const fs=require('fs'),assert=require('assert/strict'),vm=require('vm');
const {createCanvas,loadImage}=require('@napi-rs/canvas');
const txtFile=f=>fs.readFileSync(f,'utf8');
const source=Array.from(txtFile('index.html').matchAll(/<script defer src="([\w-]+\.js)"/g),m=>txtFile(m[1])).join('\n');
const els={};function el(id){return {textContent:'',style:{},classList:{toggle(){},remove(){},add(){}},append(){},firstChild:{getContext:()=>createCanvas(440,254).getContext('2d')},getContext:()=>createCanvas(id==='#world'?1672:960,id==='#world'?941:540).getContext('2d')}}
let seed=Number(process.argv.find(a=>a.startsWith('--seed='))?.slice(7)||77);const rng=Object.create(Math);rng.random=()=>((seed=seed*16807%2147483647)/2147483647);const scope={Path2D:require('@napi-rs/canvas').Path2D,clip:async (frames,name='第三章-图鉴动效.gif')=>require('sharp')(frames,{join:{animated:true}}).gif({delay:80,loop:0,effort:3}).toFile(name),buf:g=>g.canvas.toBuffer('image/png'),write:(f,b)=>fs.writeFileSync(f,b),trial:process.argv.includes('--crypt'),sweep:process.argv.includes("--sweep"),reseed:n=>{seed=n},Math:rng,capture:process.argv.includes('--capture'),elCanvas:(w,h)=>createCanvas(w,h).getContext("2d"),localStorage:{getItem(k){return this[k]||null},setItem(k,v){this[k]=v}},document:{addEventListener(){},querySelector:s=>els[s]??=el(s),createElement:s=>s==='canvas'?createCanvas(1,1):el(s),querySelectorAll:()=>[]},Image:class{async decode(){const m=await loadImage(this.src);this.im=m}},requestAnimationFrame:()=>{},window:{},console,save:(c,f)=>fs.writeFileSync(f+'.png',c.canvas.toBuffer('image/png')),assert,atlas:{}};
module.exports={vm,source,scope};
if(require.main===module)vm.runInNewContext(source+`
ready.then(async()=>{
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
clickAt(1410,770);clickAt(778,734);assert.equal(page,'rules');shot('游戏规则');clickAt(1100,770);clickAt(837,470);clickAt(324,276);clickAt(1410,124);tick(.8);render();assert.equal(page,'pick');shot('第一关选卡');assert.equal(picks.length,0);clickAt(231,829);clickAt(230,65);assert.equal(picks.length,2);clickAt(738,844);assert.equal(page,'pick');clickAt(126,336);assert.equal(picks.length,3);clickAt(231,829);assert.equal(tacticId(),0);
clickAt(1170,467);assert.equal(viewKind,'p');clickAt(801,243);assert.equal(page,'book');clickAt(364,183);assert.equal(tab,1);
for(let j=0;j<(capture?enemies.length:1);j++){detail=j;render()}
clickAt(610,180);assert.equal(tab,2);for(let j=0;j<3;j++){detail=j;render()}
clickAt(1394,771);assert.equal(page,'pick');clickAt(1360,91);assert.equal(page,'levels');shot('选关');clickAt(355,282);clickAt(1410,124);tick(.8);render();preset(0);shot('挑战选卡');clickAt(732,826);shot('布阵');console.log('screens OK');
const sim=s=>{for(let i=0;i<Math.round(s*30);i++)tick(1/30)};
const handClick=i=>place(214+stepWidth()*(i===5?picks.length:picks.indexOf(i))+.5*stepWidth(),55);
function put(i,x,y){if(sel!==i)handClick(i);if(sel===i)place(xs[x],ys[y])}
assert(readyState);
let useTools=false,measuring=false,delay=.25;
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
  if(crypt){
   const film=foes.find(f=>f.k==='film'&&f.hp>f.res);
   if(film&&readyCard(2))use(2,7,film.row)
  }
  if(crypt&&useTools){
   const aim=foes.find(f=>f.x>xs[3]&&f.k!=='t'&&units.some(u=>u.i===1&&u.row===f.row&&u.col<3));
   if(aim&&gear.ready[0]<=time){gear.pick=0;cryptUse(aim.row)}
   const close=foes.find(f=>f.k!=='t'&&f.x<615&&f.hp>f.res);
   if(crypt.n>=4&&close&&atp>=50&&gear.ready[1]<=time){gear.pick=1;cryptUse(close.row)}
  }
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
  for(const f of foes.filter(f=>f.k!=='t'&&f.k!=='film'&&f.hp>f.res)){
   if(crypt&&f.x>1000&&f.x<1460){
    if(f.k==='strep'&&readyCard(16)&&atp>=75&&!units.some(u=>u.row===f.row&&u.i===16))use(16,4,f.row);
    if(readyCard(15)&&atp>=(crypt.n>=7?150:100)&&!units.some(u=>u.i===15&&Math.abs(u.row-f.row)<=1))use(15,5,f.row)
   }
   if(f.species==='fork'&&f.x>785&&f.x<1010&&readyCard(6)&&!fieldHit(f))use(6,3,f.row);
   if((f.k==='g'||f.species==='rush')&&f.x>900&&f.x<1190&&readyCard(6)&&!fieldHit(f)&&m!==4)use(6,4,f.row);
   if(f.k==='g'&&f.x<1060&&f.x>860&&!fieldHit(f)&&readyCard(7))use(7,3,f.row);
   if(f.k==='strep'&&f.wind!=null&&readyCard(6)&&!fieldHit(f))use(6,Math.max(0,xs.findIndex(x=>x>=f.x)),f.row);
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
if(trial){
 const results=[],saved=cleared;
 for(let j=0;j<800;j++)assert(virusPose(j/30)<2&&virusPose(j/30,true)===2);
 if(capture){
  const frames=[],g=elCanvas(828,420);entered=animTime;
  for(let i=0;i<48;i++){
   animTime=entered+i*.08;
   panel(c,0,0,1656,840,0,'#0c3946','',0);
   for(let j=0;j<6;j++){
    const x=282+j%3*546,y=186+Math.floor(j/3)*410;
    c.save();c.beginPath();c.roundRect(x-264,y-170,528,393,22);c.clip();
    c.drawImage(imgs.m3,x-268,y-170,683,394);c.fillStyle='#ffe4bb6e';c.fillRect(x-264,y-170,528,393);
    showItem(j<2?0:j===2?1:2,[15,16,'strep',2,3,4][j],x,y-8,309,true);
    panel(c,x-264,y+143,528,80,0,'#154c57','',0);
    txt(c,['黏液网','中性粒细胞','A 群链球菌','ATP','隐窝探灯','回流球囊'][j],x,y+184,39,'#fff1b3');
    c.restore()
   }
   g.drawImage(c.canvas,0,0,828,420);frames.push(buf(g))
  }
  await clip(frames);
  const strip=elCanvas(900,280),demo=[];
  for(let i=0;i<50;i++){
   animTime=i*.08;
   panel(c,0,0,900,280,0,'#0d3544','',0);
   ['flakes','p','strep','film'].forEach((key,j)=>{
    const x=116+j*222;
    panel(c,x-106,9,212,260,19,grad(9,260,'#fff9e6','#ffdaa2'),'#815130',3);
    foePic(key,x,113,206,true);
    line(threats[key][0],x,236,24,202,'#153a47')
   });
   strip.drawImage(c.canvas,0,0,900,280,0,0,900,280);demo.push(buf(strip))
  }
  await clip(demo,'敌方动作预览.gif')
 }
 const savedPage=page;showBook('home');tab=1;detail=16;shot('第三章-敌人图鉴');detail=17;shot('第三章-隐窝菌膜');
 tab=0;detail=15;shot('第三章-出战图鉴');
 tab=2;for(const id of [2,3,4]){detail=id;render();animTime+=.4;render()}
 go(savedPage);
 cryptMenu();freePlay=true;shot('第三章');clickAt(367,550);assert.equal(crypt.n,7);
 render();clickAt(781,840);assert.equal(phase,'plan');start();render();
 script=[[60,0,'p']];spawn(1,'special',3);const runner=foes[0];runner.x=1163;
 sim(.2);assert.equal(runner.row,3);assert.equal(runner.turn,1);assert.match(forkTag(runner),/回 2/);
 clickAt(522,160);assert.equal(gear.pick,1);clickAt(413,656);assert.equal(atp,175);
 sim(.5);assert(runner.x>1300);clickAt(300,162);clickAt(379,522);assert.equal(gear.row,2);
 sim(3);assert.equal(runner.row,3);assert.equal(gear.used[1],1);assert.equal(gear.used[0],1);
 sim(4);assert.equal(runner.row,1);assert.equal(runner.leg,2);
 runner.x=1230;sim(6);assert.equal(runner.leg,2);assert.equal(runner.row,1);
 spawn(1,'special',3);const sealed=foes.at(-1);sealed.x=1164;fields.push({slow:true,row:1,col:5,until:time+1});
 sim(.3);assert(sealed.bound);assert.equal(sealed.row,1);
 spawn(2,'strep');const b=foes.at(-1);b.x=1159;sim(.3);assert(b.wind);
 units.push(newUnit(15,5,3));sim(.3);assert(b.held>time&&!b.ramming);
 units.push(newUnit(16,4,2));sim(.6);assert(!b.hp);
 // 无人阻挡时冲过一格，撞掉最近单位后重新原地蓄力，直到再撞或被拦截。
 enterCrypt(6);preset(0);confirmDeck();start();script=[[60,1,'p']];
 units=[newUnit(0,3,1),newUnit(0,1,1),newUnit(0,2,2)];
 spawn(1,'strep');const ram=foes[0];ram.x=1160;
 sim(2.5);assert(ram.ramming&&units.length===3);
 sim(.4);assert.equal(units.length,2);assert(!ram.ramming);
 const stop=ram.x;sim(1.6);assert.equal(ram.x,stop);assert.equal(units.length,2);
 sim(2);assert.equal(units.length,1);assert.equal(units[0].row,2);
 sim(2.4);assert(ram.ramming);
 fields.push({row:1,col:1,slow:true,until:time+2});sim(.1);assert(ram.slowed&&!ram.ramming);
 // 普通关，模拟攻击尚未冷却时挨撞，验证小盾只消耗一次且不重置攻击计时。
 for(const n of [6,7,8,9]){
  enterCrypt(n);preset(0);confirmDeck();start();script=[[60,1,'p']];
  const guard=newUnit(16,2,1),other=newUnit(16,2,2);
  units=[guard,other];guard.due=5;
  spawn(1,'strep');const chain=foes[0];chain.x=xs[2]+66;windChain(chain,0);
  sim(.1);assert(units.includes(guard)&&!guard.canBrace&&other.canBrace);
  assert.equal(guard.due,5);assert(!chain.ramming&&chain.remaining>1.8);
  sim(2.1);assert(!units.includes(guard)&&units.includes(other));
  assert(newUnit(16,2,1).canBrace)
 }
 enterCrypt(8);preset(0);confirmDeck();start();script=[[60,1,'p']];
 spawn(0,'film',7);spawn(1,'special',3);const film=foes[0],hidden=foes[1];
 sim(1);assert.equal(film.x,xs[7]);assert(routesHidden());assert.equal(forkTag(hidden),'');
 hidden.x=1161;sim(.65);assert.equal(hidden.row,3);assert.equal(forkTag(hidden),'');
 shot('第三章-路线遮挡');handClick(2);place(xs[7],ys[0]);sim(.6);
 assert(!routesHidden());assert.match(forkTag(hidden),/回 2/);shot('第三章-路线恢复');
 spawn(4,'film',7);units.push(newUnit(1,1,4));place(xs[1],ys[4]);sim(1.4);assert(!routesHidden());
 spawn(3,'film',7);foes=[foes.at(-1)];script=[];sim(.1);assert.equal(wave,1);
 for(let i=0;i<2;i++){enterCrypt(i?6:4);preset(0);shot('第三章-选卡');confirmDeck();start();sim(7.8);shot(i?'第三章-菌链':'第三章-折返')}
 enterCrypt(7);openPicker();preset(0);confirmDeck();for(const [,x,y] of crypt.spots)place(xs[x],ys[y]);
 start();sim(5.3);render();clickAt(320,164);clickAt(405,389);shot('第三章-隐窝实战');
 go('home');assert(!crypt);assert.equal(waves[2],cryptBase[0]);
 measuring=true;
 const unchanged=localStorage[progressKey];
 for(const d of cryptPlan){
  for(const [,events] of d.rounds)assert(events.every(e=>e[2]!=='special'||(e[3]>=0&&e[3]<5&&[1,2].includes(Math.abs(e[3]-e[1])))));
  for(delay of [.75,1.5])for(useTools of [false,true]){
   const group=[];
   for(let j=1;j<=20;j++){
    reseed(j*787+11);enterCrypt(d.n);const out=play(2,0);
    group.push([...out,...gear.used]);assert.equal(cleared,saved)
   }
   const w=group.filter(a=>a[1]==='done'),range=k=>w.length?Math.min(...w.map(a=>a[k]))+'–'+Math.max(...w.map(a=>a[k])):'—';
   results.push([d.n,delay,useTools,w.length,range(2),range(3),range(6),range(7),group.find(a=>a[1]!=='done')?.[5]||''])
  }
 }
 assert.equal(localStorage[progressKey],unchanged);console.table(results);write('第三章模拟.json',JSON.stringify(results,null,2));
 const lines=['# 第三章试验场 · 腭扁桃体隐窝','','[进入试验场](index.html#crypt) · [布局](第三章-试验场.png) · [实战](第三章-隐窝实战.png)','',
 '这九关独立于主线，沿用五路八列和七张出战卡。先点推荐阵容，再点虚线框。[3-10 隐窝翻翻乐](index.html#reveal) 用翻出的免费卡布防。','',
 '第一章用局部裂口、红格和破膜倒计时练习识别目标。第二章扩到四、五、六路，同时接收抗原、接应信使和处理凋亡细胞。第三章收回五路，玩家要判断同一条路上的下一颗会转去哪里。沿用各章的末波预警，旗手出发后多路进场。','',
 '每行从右侧第 8 列进入。靠左的岔口会遮挡后排直射。3-1～3-3 在第 4 列单次换路，3-4 起在金色岔口绕行，再在青色岔口回到原路。3-8 与 3-9 仅在波间换位。可以抛射追踪，也可以提前用黏膜 IgA 阻止换路。第 4 列驻留 T 负责纵向红格，巨噬细胞可以守弯和清理凋亡细胞。','',
 '## 两位伙伴与两个隐窝对手','','3-3 起提供黏液网，3-5 首次出现 A 群链球菌，3-6 起提供中性粒细胞。3-8 起加入隐窝菌膜。菌链冲撞、群攻和隐藏提示均为游戏规则。',...deck.slice(15,17).map(([name,price,,desc])=>'- **'+name+'**　'+price+' ATP。'+desc),'- **A 群链球菌**　'+threats.strep[1],'- **隐窝菌膜**　'+threats.film[1]+' 其他威胁清除后自动退场。原型见[扁桃体生物膜观察](https://pubmed.ncbi.nlm.nih.gov/12810467/)。','','## 两件工具','','工具按钮位于卡槽下方，开战后点工具再点一路，不占出战卡槽。它们是虚构的场景操作。',...toolBook.slice(3).map(([name,tip])=>'- **'+name+'**　'+tip),'',
 '## 节奏与布阵','','开战第 6 秒开始，每 8 秒掉 25 ATP。线粒体每 9 秒产一枚。清波后补 25 ATP，留 5 秒补阵。下表为基准时间，小病毒可能前后浮动 0.55 秒，首波固定。三颗团可换为两颗错开的单体。'];
 for(const d of cryptPlan){
  lines.push('','### 3-'+d.n+' '+d.title,'',d.tip,'','初始 '+d.atp+' ATP。'+d.ids.map(i=>deck[i][0]).join('、')+'。','',
  '建议站位　'+d.spots.map(([i,x,y])=>deck[i][0]+' '+(y+1)+' 路 '+(x+1)+' 列').join('，')+'。','');
  for(const [index,[name,events]] of d.rounds.entries())lines.push('- **'+name+'**（第 '+gateCols(d.n,index).map(v=>v+1).join(' → ')+' 列）　'+events.map(([s,r,k,a])=>s+' 秒 '+(r+1)+(k==='special'?'→'+(a+1)+(d.n>=4?'→'+(r+1):'')+' 路': ' 路 '+shortNames[k])).join(' / '))
 }
 lines.push('','## 同波次对照','','每组 20 个种子，30 帧每秒，决策间隔按帧取整。脚本可在一次决策里完成多次操作。使用工具时有射手就照亮远端目标，敌人接近且有余量才推回。两组使用相同阵容，时间、剩余医生和使用次数只计胜局。结果衡量脚本表现，不能换算为真人胜率。','','|关卡|间隔秒|工具|通过 / 20|秒|剩余医生|探灯次数|球囊次数|首个失守原因|','|---|---:|---|---:|---|---|---|---|---|');
 for(const [n,gap,tools,...rest] of results)lines.push('|3-'+[n,gap,tools?'开':'关',...rest].join('|')+'|');
 write('第三章布局与模拟.md',lines.join('\\n')+'\\n');
 return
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
go('home');render();clickAt(807,473);clickAt(332,278);clickAt(1411,110);sim(.9);render();
for(let n=1;n<=9;n++){
 assert.equal(stage,n);play(0,0);assert.equal(cleared,n);assert.equal(Number(localStorage[progressKey]),n);
 if(n===1)shot('领取新卡');
 if(n<9){assert.equal(award,prizes[n-1]);clickAt(828,435);assert(!awaitCard)}
 sim(.78);if(n===1)shot('新卡介绍');if(n===9)shot('通关');
 if(n===2){clickAt(548,800);assert.equal(page,'home');clickAt(823,465);clickAt(1230,282)}
 else clickAt(1088,813)
}
assert.equal(page,'guide');guideStart();render();race(false);assert.equal(Number(localStorage[progressKey]),10);shot('第一章选关');launchStage(1);render();play(0,0);assert.equal(award,-1);assert.equal(cleared,10);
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
    if(j===waves[biome].length-1){
     assert.equal(plan[0][2],'f');assert.equal(plan.filter(e=>e[2]==='f').length,1);
     assert(plan[1][0]>plan[0][0]);assert(new Set(plan.filter(e=>e[2]==='p').map(e=>e[1])).size>=3)
    }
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
