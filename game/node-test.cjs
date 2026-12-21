const fs=require('fs'),assert=require('assert/strict'),vm=require('vm');
const {createCanvas,loadImage}=require('@napi-rs/canvas');
const txtFile=f=>fs.readFileSync(f,'utf8');
const source=['drawing.js','flag.js','motion.js','arena.js','waves.js','friends.js','loadout.js','campaign.js','display.js','screens.js','library.js','combat.js','special.js','node-chapter.js','node-art.js','crypt.js','finales.js','voice.js','voice-art.js','zone.js','echo.js','game.js'].map(txtFile).join('\n');
const els={};function el(id){return {textContent:'',style:{},classList:{toggle(){},remove(){},add(){}},append(){},firstChild:{getContext:()=>createCanvas(440,254).getContext('2d')},getContext:()=>createCanvas(id==='#world'?1672:960,id==='#world'?941:540).getContext('2d')}}
let seed=Number(process.argv.find(a=>a.startsWith('--seed='))?.slice(7)||77);const rng=Object.create(Math);rng.random=()=>((seed=seed*16807%2147483647)/2147483647);const scope={Path2D:require('@napi-rs/canvas').Path2D,sweep:process.argv.includes("--sweep"),reseed:n=>{seed=n},Math:rng,capture:process.argv.includes('--capture'),elCanvas:(w,h)=>createCanvas(w,h).getContext("2d"),localStorage:{getItem(k){return this[k]||null},setItem(k,v){this[k]=v}},document:{addEventListener(){},querySelector:s=>els[s]??=el(s),createElement:s=>el(s),querySelectorAll:()=>[]},Image:class{async decode(){const m=await loadImage(this.src);this.im=m}},requestAnimationFrame:()=>{},window:{},console,save:(c,f)=>fs.writeFileSync(f+'.png',c.canvas.toBuffer('image/png')),assert,atlas:{},animate:process.argv.includes('--animate'),gif:async frames=>{const sharp=require('sharp');await sharp(frames,{join:{animated:true}}).gif({delay:70,loop:0,effort:4}).toFile('第二章-动作演示.gif')},buffer:g=>g.canvas.toBuffer('image/png'),write:(name,body)=>fs.writeFileSync(name,body)};
vm.runInNewContext(source+`
ready.then(async()=>{
for(const k in imgs)imgs[k]=imgs[k].im;
const shot=name=>{render();if(capture)save(c,name)};
function sim(sec,hz=30){for(let j=0;j<Math.round(sec*hz);j++)tick(1/hz)}
function handPick(id){place(214+stepWidth()*(picks.indexOf(id)+.5),53)}
function use(id,col,row){
 if(!picks.includes(id)||atp<cardPrice(id)||time<cd[id])return false;
 if(sel>=0)handPick(sel);handPick(id);place(xs[col],ys[row]);return true
}
const nearRow=r=>ys.length===2?0:ys.length===4?r<2?1:2:r<3?1:4;
function respond(){
 if(sel>=0)handPick(sel);
 const s=nodeState,free=(col,r)=>!units.some(u=>u.col===col&&u.row===r);
 const coin=coins.find(v=>!v.fly);
 const h=s.jobs.find(h=>!h.done&&h.state==='arrived');
 if(h)return place(xs[0],ys[h.row]);
 const need=s.jobs.filter(h=>h.state==='waiting'&&!h.done).sort((a,b)=>a.until-b.until);
 for(const h of need){
  const id=h.k==='relay'?13:9,r=nearRow(h.row),col=(id===9?[3,2,1]:[4,5,6]).find(j=>free(j,r));
  if(col==null||units.some(u=>u.i===id&&nodeNear(u,h)&&(id!==9||Math.abs(u.col-2)<=1)))continue;
  if(use(id,col,r))return;
  const u=units.find(u=>u.i===id);
  if(u&&use(10,u.col,u.row)){if(carrier)place(xs[col],ys[r]);return}
 }
 const stock=units.find(u=>u.stock);if(stock)return place(xs[stock.col],ys[stock.row]);
 if(coin&&time-coin.t>.5)return place(coin.x,coin.y);
 const fs=foes.filter(f=>f.hp>f.res).sort((a,b)=>a.x-b.x);
 for(const f of fs){
  const p=units.find(u=>u.i===1&&u.charge<=time&&u.row===f.row&&xs[u.col]<f.x);
  if(p)return place(xs[p.col],ys[p.row]);
  if(f.x<710&&picks.includes(2)&&atp>=25&&cd[2]<=time){handPick(2);place(f.x,ys[f.row]);return}
  const r=nearRow(f.row);
  if(!units.some(u=>u.i===9&&Math.abs(u.row-f.row)<=1)&&free(3,r)&&use(9,3,r))return;
  if(atp>=125&&free(1,f.row)&&!units.some(u=>u.i===1&&u.row===f.row)&&use(1,1,f.row))return;
  if(f.x<800&&free(2,f.row)&&use(7,2,f.row))return
 }
 if(stage>=16&&picks.includes(14)&&atp>=100&&!units.some(u=>u.i===14)&&free(2,1)){use(14,2,1);return}
 if(atp>=100&&picks.includes(13)&&!units.some(u=>u.i===13))use(13,4,1)
}
function play(n,delay,mode='normal',fps=30){
 enterNode(n,mode!=='story');preset(0);confirmDeck();assert.equal(phase,'plan');
 const last=waves[1].at(-1)[1];
 assert.equal(last[0][2],'f');assert.equal(last.filter(e=>e[2]==='f').length,1);
 assert(new Set(last.filter(e=>e[2]==='p').map(e=>e[1])).size>=3);
 assert.equal(ys.length,nodeConfig[n-11][1]);assert(picks.every(usable));
 for(const [i,col,row] of openings[1][0]){place(xs[col],ys[row]);assert(units.some(u=>u.i===i))}
 start();let decisions=0;
 for(;time<210&&phase==='play';){
  sim(delay,fps);if(phase!=='play')break;
  if(mode!=='passive'){respond();decisions++}
  if(capture&&mode==='story'&&n===19&&wave===2&&clock>=-1.6&&clock<-1.1)shot('末波-预警');
  if(capture&&mode==='story'&&n===19&&wave===2&&clock>=7.4&&clock<7.9)shot('末波-增援');
  if(mode==='story'&&n===19&&time>11&&time<11.52)shot('第二章-六路战场')
 }
 return {win:phase==='done',seconds:Math.round(time),docs:docs.filter(d=>d.state==='ready').length,atp,decisions,missed:nodeState.missed,received:nodeState.delivered,stored:nodeState.stored,eaten:nodeState.eaten,loss}
}
nodeSelect();shot('第二章-选关');clickAt(772,584);assert(nodePractice);assert.equal(stage,18);shot('第二章-选卡');
showBook('pick');tab=0;for(let i=0;i<bookCards.length;i++){detail=i;render();if(i===12)shot('全章-出战卡')}
tab=1;for(let i=0;i<enemies.length+nodeKeys.length;i++){detail=i;render();if(listKey(i)==='relay')shot('第二章-图鉴')}
function listKey(i){return [...enemies,...nodeKeys][i]}
assert.equal(cleared,0);play(11,.5);assert.equal(cleared,0);
cleared=10;nodeSelect();render();clickAt(288,304);assert.equal(stage,11);assert(!nodePractice);
for(let n=11;n<20;n++){
 if(n===16)shot('第二章-复合物选卡');
 const result=play(n,.5,'story');console.log(n,result.win,result.seconds,result.docs,result.missed,result.received,result.stored,result.eaten,result.loss);
 assert(result.win,'recommended path failed: '+n);
 assert.equal(cleared,n);assert.equal(+localStorage[progressKey],n);assert.equal(page,'prize');assert.equal(award,prizes[n-1]??-1);
 render();if(awaitCard){clickAt(820,440);sim(.8);shot('第二章-'+deck[award][0])}
 sim(.7);clickAt(1080,801);
 if(n<19)assert.equal(stage,n+1);else {assert.equal(page,'finale');assert.equal(extra.n,2);nodeSelect()}
}
launchStage(1);assert.equal(ys.length,5);launchStage(0,1);assert.equal(waves[1],baseNode[0]);
enterNode(16,true);preset(0);confirmDeck();start();script=[[60,1,'grain',7]];
units.push(newUnit(14,2,1));for(let j=0;j<3;j++){spawn(1,'complex');foes[foes.length-1].x=xs[2];sim(.1)}
assert.equal(units[0].stock,2);assert.equal(foes.length,1);
const before=atp;place(xs[2],ys[1]);assert.equal(atp,before+50);
sim(.1);assert.equal(units[0].stock,1);
for(const k of ['relay','apoptotic','apoptotic'])nodeSpawn(5,k);sim(10.2);assert.equal(phase,'lost');assert.match(loss,/超时/);
enterNode(17,true);preset(0);confirmDeck();use(9,3,1);const beforeMove=atp;use(10,3,1);place(xs[3],ys[4]);assert(!nodeState.free);assert.equal(atp,beforeMove);
if(capture){
 bg('m2');shade(.59);plate(56,45,1560,850);txt(c,'第二章   /   引流淋巴结',836,116,45,'#fff0ba');
 [...nodeKeys,13,14].forEach((k,j)=>{
  const x=270+j%4*377,y=337+Math.floor(j/4)*348;
  panel(c,x-174,y-153,348,326,29,grad(y-150,323,'#fff9db','#ffde9f'),'#633d34',4);
  if(typeof k==='string')nodeArt(k,x,y-32,244,j*.35);else portrait(k,x,y-32,234,2);
  txt(c,typeof k==='string'?nodeTypes[k][0]:deck[k][0],x,y+99,32,'#143f55');
  txt(c,'首次登场   '+['2-1','2-2','2-4','2-3','2-5','2-6','2-3','2-6'][j],x,y+142,21,'#8c4833')
 });save(c,'第二章-角色一览')
}
if(animate){
 const frames=[],small=elCanvas(880,400);
 for(let j=0;j<48;j++){
  const t=j*.07;
  panel(c,0,0,1672,760,0,'#0b3849','#0b3849',0);
  [...nodeKeys,13,14].forEach((k,i)=>{
   const x=216+i%4*413,y=167+Math.floor(i/4)*373;
   panel(c,x-191,y-153,382,347,27,grad(y-150,345,'#fff9dc','#ffdfaa'),'#063341',5);
   const shake=Math.sin(t*6+i)*8;
   if(i<6)nodeArt(k,x,y-13+shake,259,t,i===1?'rush':i===5&&t>1.5?'waiting':'demo');
   else portrait(k,x,y-9+shake,246,[0,0,1,2,2,1][Math.floor(t*4)%6]);
   txt(c,i<6?nodeTypes[k][0]:deck[k][0],x,y+142,39,'#103848')
  });
  small.drawImage(c.canvas,0,0,1672,760,0,0,880,400);frames.push(buffer(small))
 }
 await gif(frames)
}
if(sweep){
 const report=[];
 for(let i=11;i<=19;i++){
  for(const gap of [.5,1,1.5,2.5,0]){
   const games=[];for(let j=1;j<=30;j++){reseed(23+j*733);games.push(play(i,gap||.5,gap?'normal':'passive',j%2?30:60))}
   const wins=games.filter(a=>a.win),values=field=>wins.map(a=>a[field]);
   const range=k=>wins.length?[Math.min(...values(k)),Math.max(...values(k))].join('–'):'—';
   report.push([levelNo(i),gap||'只布阵',wins.length,range('seconds'),range('docs'),range('atp'),range('missed'),games.filter(a=>a.loss.includes('超时')).length]);
  }
 }
 console.table(report);write('第二章模拟.json',JSON.stringify(report,null,2))
}
console.log('node checks complete')
})`,scope)
