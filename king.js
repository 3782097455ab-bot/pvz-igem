'use strict';
threats.king=['HPV 大魔王','右侧金框内的三路能打中本体。传送带免费供卡。点浆细胞抛射，点隐窝拆除倒计时。击破八段生命值即可获胜。'];
targetRoles.king='首领';
zoneNotes.king='不同部位取自独立情境。魔王招式是游戏设定。';
const kingKey='epiwatch.king.v2', kingHP=[1240,2480,3752,3480,3824,4096,4456,5000];
const kingActs=[
 [4,'无声入场','宫颈筛查 · 初次检查','我最近挺好的，没觉得哪儿不舒服。','这次筛查查出了高危型 HPV。很多人感染后没有明显不适。先把这次的结果留好。','带上前四章练就的本领，守住五路，击碎魔王的王冠！'],
 [0,'裂口佯攻','皮肤科 · 手指','我手指上长了个小疙瘩，摸着有点糙。','有些类型的 HPV 会引起寻常疣。手指上长了疣，尽量别去抠它。','依次点裂口两端的圆圈。带屑颗粒走过的格子要清理。'],
 [1,'淋巴回流','查体 · 颈部淋巴结','医生，您刚才摸我脖子，是在看什么呀？','我在检查淋巴结。附近组织里的抗原会随淋巴液到这里，免疫细胞在这儿识别它们。','接齐三枚信号，漏一枚会丢一半卡。巨噬细胞负责胞葬。'],
 [2,'隐窝伏击','耳鼻喉科 · 口咽','这几天咽口水的时候，嗓子有点疼。','扁桃体表面有些小凹陷，叫隐窝。部分口咽癌与 HPV 有关，但嗓子疼有很多原因，光凭这一点判断不了。','点开隐窝，留意转、回两道岔口。中性粒细胞能挡一次冲撞。'],
 [3,'声带逆流','耳鼻喉科 · 喉部','今天早上打电话，说着说着，嗓子就哑了。','声音嘶哑有很多原因。这个病例里，喉乳头状瘤影响了声带振动。这类病变常和 HPV 6 型或 11 型有关。','注意风向，点声波震散黏液，帮伙伴稳住阵脚。'],
 [4,'旧址再现','宫颈筛查 · 后来复查','上次的报告我也带来了。跟这次比，有变化吗？','这次又查出了同一种高危型 HPV。我们把两次的结果放在一起看，再决定接下来怎么检查。','五路各有机关。看预告安排防线，记忆 T 会追击金色标记。'],
 [4,'交界警报','复诊 · 宫颈细胞','两次都查出来了，我是得癌症了吗？','查出 HPV 不等于得了癌症。高危型 HPV 持续感染可能引起癌前病变，后续要结合检查结果来判断。','横着三格用效应 T，竖着三格用驻留 T。把它放在中间。'],
 [4,'最后一格','宫颈筛查 · 两份记录','我最近挺好的，没觉得哪儿不舒服。','她两次来都没觉得不舒服。把报告放在一起，才能看到同一种高危型 HPV 又出现了。','王冠碎了，它还在！盯住它落地的三路，打完最后一段。']
].map(([site,name,visit,quote,doctor,tip])=>({site,name,visit,quote,doctor,tip}));
const kingSlots=[1,2,3,4,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],kingRows=[0,1,2,3,4];
const kingSkills=[
 ['mark','slam','slam'],['rift','slam','rift','mark'],['signal','death','slam','signal','mark','signal','death'],
 ['pot','slam','pot','mark'],['wind','mucus','mark','wind','slam'],
 ['mark','rift','signal','pot','mark','wind','death','mucus'],['mark','slam','mark','death'],
 ['wind','pot','mark','death','slam','signal','mark','rift','mucus']
];
const kingNames={mark:'三格感染',slam:'激光',rift:'表皮裂口',signal:'信号接力',pot:'隐窝',wind:'气流',mucus:'黏液栓',death:'凋亡 B 细胞'};
const kingEnemies=[
 ['p','g','p','f'],['flakes','p','g','flakes','f'],['lobber','jet','shell','complex','grain','lobber'],
 ['fork','strep','fork','film','g','strep'],['rush','plug','p','rush','g'],
 ['flakes','lobber','fork','strep','rush','plug','complex'],['g','lobber','f','shell','rush','strep'],
 ['fork','strep','lobber','plug','rush','film','flakes','g','jet','f','complex','shell']
];
// Share the opening layout across acts. Keep the two local counters together.
const kingBelts=[
 [3,8,4,12],[9,6,10,7],[13,11,14,9],[16,15,6,16],
 [17,18,6,18],[9,16,13,15],[3,8,4,12],[18,13,15,16]
].map(([a,b,c,d])=>({
 opening:[1,1,1,7,a,b,19,20],
 // Only regular deliveries advance this loop. One plasma cell per three cards.
 cycle:[1,9,c, 1,7,20, 1,a,2, 1,19,b, 1,d,11, 1,12,10]
}));
let king;
function kingBook(from='zone'){showBook(from);tab=1;detail=bookEnemies().indexOf('king')}
function kingStart(n=0){
 return {n,team:[[1,0,1],[1,0,3]],spent:[]}
}
function kingLoad(){
 try{
  const v=JSON.parse(localStorage.getItem(kingKey)||localStorage.getItem('epiwatch.king.v1'));
  if(v&&Number.isInteger(v.n)&&v.n>0&&v.n<8&&Array.isArray(v.spent)&&Array.isArray(v.team)){
   const team=v.team.filter(([i,col,r])=>kingSlots.includes(i)&&Number.isInteger(col)&&col>=0&&col<6&&kingRows.includes(r));
   return {n:v.n,team,spent:v.spent.filter(r=>kingRows.includes(r))}
  }
 }catch{}
 return kingStart()
}
function openKing(){
 kingMicStop();
 closeVoice();closeCrypt();closeZone();switchLanes();stage=0;biome=4;nodePractice=false;
 king={save:kingLoad()};go('king');kingRestore()
}
function kingMode(mode){king.mode=mode;king.elapsed=0}
function kingRestore(auto=false){
 const save=king.save,n=save.n;
 pause(false);phase='play';
 king={save,n,auto,t:0,mode:'story',elapsed:0,hp:kingHP[n],row:2,old:2,jump:-3,hit:-1,
  units:[],mobs:[],cards:[],events:[],shots:[],fx:[],spent:save.spent.slice(),selected:null,
  draw:0,deal:2.8,spawn:3,wave:0,shift:8,cast:5,seq:0,stamp:-5,spell:'',wind:0,
  airUntil:-1,ready:0,boost:0,tag:0,banner:'',until:0,damage:0,count:0,move:null,vertical:false,opened:[],stroke:null};
 // Run the original chapter rules on this arena's entities.
 time=clock=wave=links=0;units=king.units;foes=king.mobs;fx=[];blocks=[];fields=[];hazards=[];
 focus=carrier=null;airDrops=[];airSweeps=[];nodeState=newNodeState();
 for(const [i,col,r] of save.team)kingUnit(i,col,r);
 for(const r of [1,3])if(!king.units.some(u=>u.i===1&&u.r===r)){
  const col=[0,1,2,3,4,5].find(j=>!kingAt(j,r));if(col!=null)kingUnit(1,col,r)
 }
 for(const i of kingBelts[n].opening)kingDeal(i,true)
}
function kingAdvance(){
 const k=king;
 if(k.n===7){
  try{localStorage.setItem('epiwatch.zone.10','1');localStorage.setItem(kingKey,JSON.stringify(kingStart()));localStorage.setItem('epiwatch.king.v1','null')}catch{localOK=false}
  kingMode('win');return
 }
 k.save={n:k.n+1,team:k.units.filter(u=>u.hp>0).map(u=>[u.i,u.col,u.r]),spent:k.spent.slice()};
 try{localStorage.setItem(kingKey,JSON.stringify(k.save))}catch{localOK=false}
 kingRestore(true)
}
const kingAt=(col,r)=>king.units.find(u=>u.col===col&&u.r===r&&u.hp>0);
const kingRange=r=>Math.abs(r-king.row)<=1;
function kingUnit(i,col,r){
 const u=Object.assign(newUnit(i,col,r),{hp:i===7?4:2,next:0,last:-3,arc:0});
 Object.defineProperty(u,'r',{get(){return this.row},set(v){this.row=v}});king.units.push(u);return u
}
function kingHint(s,d=3){king.banner=s;king.until=king.t+d}
function kingFx(x,y,s,color='#ffe88a'){king.fx.push({x,y,s,color,t:king.t})}
function kingDeal(i,initial=false){
 const k=king;
 if(i==null){
  const pool=kingBelts[k.n].cycle;
  i=pool[k.draw++%pool.length]
 }
 if(k.cards.length>=9){
  // Retire a duplicate before a unique counter. Never push out a selected card
  // or the last plasma cell. Signal penalties still sample the entire hand.
  const gone=k.cards.findIndex(v=>v!==k.selected&&
   (v.i===i||k.cards.some(other=>other!==v&&other.i===v.i)));
  k.cards.splice(gone>=0?gone:k.cards.findIndex(v=>v!==k.selected&&v.i!==1),1)
 }
 k.cards.push({i,x:initial?92+k.cards.length*140:Math.max(1410,(k.cards.at(-1)?.x||0)+140)})
}
function kingHurt(amount,r){
 const k=king;
 if(!kingRange(r)||k.hp<=0)return;
 const dmg=Math.min(k.hp,amount);k.hp-=dmg;k.damage+=dmg;k.hit=k.t;
 kingFx(1350,ys[r], '−'+dmg,'#fff5ac')
}
function kingFire(u,target,dmg,arc=false){
 const k=king;
 u.last=k.t;
 k.shots.push({x:xs[u.col],y:ys[u.r],sx:xs[u.col],sy:ys[u.r],r:u.r,target,dmg,t:k.t,arc,i:u.i})
}
function kingSpawn(r,kind='p',x=1290){
 const hp=({p:20,g:45,f:32,flakes:38,rush:24,strep:40,fork:42,film:20,lobber:35,plug:50})[kind]||nodeHP[kind]||20;
 const species=['fork','lobber','rush','flakes'].includes(kind)?kind:null;
 const m={row:r,kind,k:species?'special':kind,species,hp,x,hit:-1,slow:0,res:0,born:king.t,origin:r,
  leg:0,turn:[2,3,4,1,2][r],prior:Math.min(5,xs.findIndex(v=>v+91>x))};
 Object.defineProperty(m,'r',{get(){return this.row}});
 if(kind==='strep'&&x<xs[5])windChain(m,2);
 king.mobs.push(m);king.count++;return m
}
function kingDamage(u,d){
 u.hp-=d;kingFx(xs[u.col],ys[u.r],u.hp>0?'受击':'击破','#ff9778')
}
function kingAir(){
 const k=king;
 if(k.mode!=='field'||phase==='lost'||paused||k.airUntil<k.t||k.ready>k.t)return;
 k.ready=k.t+9;k.pulse=k.t;k.events=k.events.filter(v=>v.type!=='mucus'&&v.type!=='wind');
 for(const u of k.units)u.sticky=0;
 for(const m of k.mobs)if(m.kind==='plug')m.hp=0;
 for(const m of k.mobs)if(kingRange(m.r)){m.hp-=30;m.x=Math.min(1260,m.x+100)}
 k.wind=0;kingHurt(54,k.row);kingHint('声波击退了三路敌人，黏液也被震散了。')
}
function kingTap(x,y){
 const k=king,t=k.t;
 if(k.mode!=='field'||paused||phase==='lost')return;
 const r=ys.findIndex(v=>Math.abs(v-y)<68),col=xs.slice(0,6).findIndex(v=>Math.abs(v-x)<98);
 const v=k.events.find(v=>v.type==='signal'&&t>=v.start&&Math.hypot(x-v.x,y-ys[v.r])<72);
 if(v)return kingResolve(v,true);
 if(r<0)return;
 for(const h of k.events)if(h.type==='rift'){
  const d=endAt(h,x,y);
  if(d){if(h.armed===-d)kingResolve(h,true);else h.armed=d;return}
 }
 const pot=k.events.find(e=>e.type==='pot'&&e.col===col&&e.r===r);
 if(pot)return kingResolve(pot,true);
 const u=kingAt(col,r);
 if(k.remove){
  if(kingBlocked(col,r))blocks=blocks.filter(b=>b.col!==col||b.row!==r);
  else if(u)units.splice(units.indexOf(u),1);
  else return kingHint('点伙伴或地上的碎屑。');
  k.eat={x:xs[col],y:ys[r],t};k.remove=false;return
 }
 if(k.selected)return kingTapCard(k.selected,col,r,x,y);
 if(!u||u.mute>t||u.sticky>t)return;
 if(u.i===18){
  if(u.charge>t)return kingHint('强扫还要等 '+Math.ceil(u.charge-t)+' 秒。',1.5);
  airAction(u,true);if(u.charge<=t)kingHint('同路前方暂无移动目标。',1.5);
  return
 }
 if(u.i===1){
  if(u.arc>t)return kingHint('抛射还要等 '+Math.ceil(u.arc-t)+' 秒。',1);
  const lane=foes.filter(m=>m.hp>0&&m.r===r&&m.x>=xs[col]).sort((a,b)=>b.x-a.x);
  const target=k.siege?.r===r?null:lane.find(m=>['lobber','film','fork'].includes(m.kind))||(kingRange(r)?null:lane[0]);
  if(!target&&!kingRange(r))return kingHint('前方暂时没有目标。',1.5);
  u.arc=t+8;kingFire(u,target,42,true)
 }
}
function kingCast(type){
 const k=king,t=k.t,r=k.row,rows=[r-1,r,r+1];
 k.spell=type;k.stamp=t;
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 const put=(p,delay,extra={})=>k.events.push({...p,type,at:t+delay,born:t,...extra});
 if(type==='mark')return kingMark();
 if(type==='slam'){
  const lane=pick(rows.filter(row=>k.units.some(u=>u.r===row)))??r;
  put({col:-1,r:lane},4);kingHint('第 '+(lane+1)+' 路激光！放屏障挡住，否则全路伙伴损失一半耐久。',4)
 }else if(type==='death'){
  const row=pick(kingRows.filter(i=>king.units.some(u=>u.r===i&&u.col<=3)))??r;
  hazards.push({row,col:3,x:xs[3],at:t+7,duration:7,bCell:true});
  kingDeal(9);kingHint('凋亡 B 细胞即将破膜。把巨噬细胞放进周围九格，拦下冲击波。',5)
 }else if(type==='signal'){
  const batch={got:0};
  rows.forEach((row,j)=>put({col:-1,r:row},5.6+j*1.15,{x:1240,start:t+j*1.15,batch,num:j+1}));
  kingHint('依次接住三枚紫色信号。漏一枚，随机失去一半手牌。',5)
 }else if(type==='wind'||type==='mucus'){
  k.airUntil=t+9;k.wind=type==='wind'?(k.direction===1?-1:1):0;
  if(k.wind){
   k.direction=k.wind;put({col:-1,r},4,{dir:k.wind});
   kingHint((k.wind>0?'呼气，向右推一格':'吸气，向左拉一格')+'，边缘伙伴退回传送带。点声波抵消。',4)
  }else{
   for(const row of [r-1,r+1]){
    put({col:5,r:row},7);kingSpawn(row,'plug',1220)
   }
   kingHint('两侧黏液让伙伴停火。用声波清场，或向前强扫。',5)
  }
 }else if(type==='pot'||type==='rift'){
  const lanes=kingRows.slice(),pot=type==='pot';
  kingHint(pot?'点开隐窝！倒计时结束会炸毁周围九格。':'依次点亮裂口两端，或从一端划到另一端。',5);
  for(let j=0;j<(pot?3:2);j++){
   const row=lanes.splice(Math.floor(Math.random()*lanes.length),1)[0];
   const cols=(pot?[2,3,4,5]:[2,3,4]).filter(c=>!k.events.some(e=>e.r===row&&e.col===c));
   if(!cols.length)continue;
   const col=pick(cols.filter(c=>!kingAt(c,row)))??pick(cols);
   if(pot)put({col,r:row,row},10+j*1.3,{opened:null,friend:col===2||j===0||Math.random()<.28});
   else put({col,r:row},9,{x:xs[col],y:ys[row],until:t+9,armed:0})
  }
 }
}
function kingResolve(v,ok){
 const k=king,x=xs[v.col],y=ys[v.r],type=v.type;
 const index=k.events.indexOf(v);if(index<0)return;
 k.events.splice(index,1);
 if(type==='signal')return kingSignal(v,ok);
 if(type==='wind'){
  for(const row of [v.r-1,v.r,v.r+1]){
   const list=k.units.filter(u=>u.r===row).sort((a,b)=>v.dir*(b.col-a.col));
   for(const u of list){
    const dest=u.col+v.dir;
    if(dest<0||dest>=6){
     // Displace edge units onto the belt so full lanes can move.
     kingDeal(u.i);u.hp=0;kingFx(xs[u.col],ys[row],'回到传送带','#86ffdc');continue
    }
    if(!kingAt(dest,row)&&!kingBlocked(dest,row)&&!k.events.some(e=>e.col===dest&&e.r===row)){
     u.from=u.col;u.col=dest;u.moved=k.t
    }
   }
  }
  k.wind=0;kingHint('气流推移了三路，越界的伙伴会回到传送带。');return
 }
 if(type==='slam')return kingLaser(v.r);
 if(type==='pot'){
  if(ok){
   v.opened=k.t;k.opened.push(v);
   if(v.friend){kingDeal(16);kingFx(x,y,'中性粒细胞 +1','#abffda')}
   else kingSpawn(v.r,v.col===5?'fork':v.col===4?'strep':'p',x)
  }else{
   for(const u of k.units)if(Math.abs(u.r-v.r)<=1&&Math.abs(u.col-v.col)<=1)kingDamage(u,10);
   k.blast={x,y,t:k.t}
  }
 }else if(type==='infection'||type==='rift'){
  if(ok)kingFx(x,y,type==='rift'?'已封口':'感染已清除','#abffda');
  else{
   const u=kingAt(v.col,v.r);if(u&&type==='infection')kingDamage(u,4);
   kingSpawn(v.r,type==='rift'?'flakes':'g',Math.max(310,x))
  }
 }
}
function kingCombat(dt){
 const k=king,n=k.n,t=k.t+=dt;
 time=clock=t;units=k.units;foes=k.mobs;
 if(t>=k.deal){kingDeal();k.deal=t+2.85}
 for(let j=0;j<k.cards.length;j++){
  const v=k.cards[j];v.x=Math.max(92+140*j,v.x-340*dt)
 }
 if(k.siege&&t>=k.siege.until){
  kingLaser(k.siege.r);k.siege=null
 }
 if(t>=k.shift){
  k.old=k.row;k.row=k.row===2?(Math.random()<.5?1:3):k.row===1?3:2;
  if(n>=2&&k.units.length>=12){
   const lanes=kingRows.filter(kingRange);
   const count=r=>k.units.filter(u=>u.r===r).length;
   const r=lanes.sort((a,b)=>count(b)-count(a))[0];
   k.siege={r,until:t+5};
   kingHint('第 '+(r+1)+' 路激光！点同路浆细胞抛射打断，或在最前面放屏障。',5)
  }
  k.jump=t;k.shift=t+10+Math.random()*3
 }
 if(t>=k.spawn){
  const j=k.wave++,r=(2+j*3+Math.floor(j/5))%5;
  const list=kingEnemies[n],kind=list[j%list.length];
  kingSpawn(r,kind);
  if(kind==='f')kingSpawn((r+4)%5,'g');
  if(kind==='f'||j%3===2||n>4&&j%4===0)kingSpawn((r+2)%5,'p');
  k.summon=t;k.spawn=t+Math.max(2.7,3.85-n*.12-Math.floor(t/65)*.18)
 }
 if(t>=k.cast){
  const list=kingSkills[n];kingCast(list[k.seq++%list.length]);
  k.cast=t+(n===6?7:8.6)
 }
 kingEventTick(dt);
 for(const u of k.units){
  if(u.hp<=0||u.mute>t||u.sticky>t||u.next>t||kingSupport(u))continue;
  const x=xs[u.col],r=u.r;
  const melee=u.i===9||u.i===16;
  const targets=k.mobs.filter(m=>m.hp>0&&m.kind!=='film'&&!(m.kind==='lobber'&&!m.sent)&&!nodeKeeper(m)&&Math.abs(m.r-r)<(u.i===9?2:1)&&(melee?Math.abs(m.x-x)<(u.i===9?285:202):m.x>x-25)).sort((a,b)=>a.x-b.x);
  const boss=kingRange(r)&&(!melee||u.col===5);
  if(!boss&&!targets.length)continue;
  const marked=k.tag>t&&u.i===20&&boss;
  if(u.i===16&&targets.length)for(const m of targets)kingFire(u,m,m.k==='strep'?40:20);
  else kingFire(u,marked?null:targets[0]||null,marked?37:u.i===1?10:u.i===9&&targets[0]&&tripletCatch(targets[0])?45:20);
  u.next=t+(u.i===1?2.2:melee?3.8:4.6)*(k.boost>t?.66:1)*(nearbyHelper(u)?2/3:1)
 }
 k.shots=k.shots.filter(s=>{
  const m=s.target,speed=s.arc?670:860;
  if(m&&(m.hp<=0||!s.arc&&s.i===1&&m.r!==s.r))return false;
  if(s.arc){
   const p=clamp((t-s.t)/1.24);
   s.x=lerp(s.sx,m?m.x:1330,p);
   s.y=lerp(s.sy,m?enemyY(m):s.sy,p)-Math.min(160,s.sy-183)*4*p*(1-p);
   if(p<1)return true
  }else if(m){
   const dx=m.x-s.x,dy=enemyY(m)-s.y,d=Math.hypot(dx,dy);
   if(d>speed*dt+18){s.x+=speed*dt*dx/d;s.y+=speed*dt*dy/d;return true}
  }else if((s.x+=speed*dt)<1312)return true;
  if(m){m.hp-=s.dmg;m.hit=t;if(m.k==='shell'&&!m.rushUntil)m.rushUntil=t+3}
  else{
   if(s.arc&&k.siege?.r===s.r){
    k.siege=null;kingFx(1340,ys[s.r]-48,'打断！','#86ffdb')
   }
   kingHurt(s.dmg,s.r)
  }
  return false
 });
 if(k.hp<=0){kingMicStop();kingMode('hit');return}
 for(const m of k.mobs){
  if(m.hp<=0)continue;
  kingMoveMob(m,dt);
  if(m.hp<=0)continue;
  if(m.x<95){
   if(k.spent.includes(m.r)){kingMicStop();phase='lost';k.failed=m.r;return}
   k.spent.push(m.r);for(const other of k.mobs)if(other.r===m.r)other.hp=0;
   k.rescue={t,r:m.r}
  }
 }
 for(const a of fx)if(a.msg)kingFx(a.x,a.y,a.msg,a.color);
 fx=[];foes=k.mobs=k.mobs.filter(m=>m.hp>0);units=k.units=k.units.filter(u=>u.hp>0);k.fx=k.fx.filter(v=>t-v.t<.76)
}
function kingTick(dt){
 if(paused||phase==='lost')return;
 king.elapsed+=dt;
 if(king.mode==='story'&&king.auto&&king.elapsed>6)kingMode('fade');
 if(king.mode==='fade'&&king.elapsed>=.52)kingMode('field');
 if(king.mode==='hit'&&king.elapsed>=1.2)return kingAdvance();
 if(king.mode==='field'){kingMicSample();kingCombat(dt)}
}
function kingKeyPress(e){
 if(e.code==='Space'){e.preventDefault();kingAir();render()}
}

function kingMicStop(){
 if(!king)return;
 king.pending=false;
 if(king.mic){
  king.mic.stream.getTracks().forEach(t=>t.stop());king.mic.ctx.close().catch(()=>{});king.mic=null
 }
}
async function kingMicToggle(){
 const k=king;
 if(k.mic||k.pending)return kingMicStop();
 let ctx,stream;
 try{
  k.pending=true;ctx=new AudioContext();await ctx.resume();
  if(!k.pending||k!==king)throw Error();
  stream=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
  if(!k.pending||k!==king||paused||page!=='king'||k.mode!=='field'||phase==='lost')throw Error();
  const input=ctx.createMediaStreamSource(stream),an=ctx.createAnalyser();an.fftSize=2048;input.connect(an);
  k.mic={ctx,stream,input,an,next:0,buf:new Float32Array(2048),voice:0};
  stream.getAudioTracks()[0].onended=()=>{if(k===king&&k.mic?.stream===stream)kingMicStop()};
 }catch{
  if(ctx)ctx.close().catch(()=>{});stream?.getTracks().forEach(t=>t.stop());
  if(k===king&&k.pending)kingHint('麦克风不可用，点声波按钮或按空格也能反击。')
 }finally{k.pending=false}
}
function kingMicSample(){
 const k=king,m=k.mic;
 if(!m||k.t<m.next)return;
 m.next=k.t+.08;m.an.getFloatTimeDomainData(m.buf);
 const [level,pitch]=echoPitch(m.buf,m.ctx.sampleRate);
 m.voice=pitch&&level>.04?m.voice+1:0;
 if(m.voice>=3){kingAir();m.voice=0}
}
