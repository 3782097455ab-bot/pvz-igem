'use strict';
threats.king=['HPV 大魔王','右侧金框内的三路能打中本体。传送带免费供卡。点浆细胞抛射，点隐窝拆除倒计时。击破八段生命值即可获胜。'];
targetRoles.king='首领';
zoneNotes.king='不同部位取自独立情境。魔王招式是游戏设定。';
const kingKey='epiwatch.king.v2', kingHP=[1550,3100,4690,4350,4780,5120,5570,6250];
const kingActs=[
 [4,'无声入场','宫颈筛查 · 初次检查','我最近挺好的，没觉得哪儿不舒服。','这次筛查查出了高危型 HPV。很多人感染后没有明显不适。先把这次的结果留好。','带上前四章练就的本领，守住五路，击碎魔王的王冠！'],
 [0,'裂口佯攻','皮肤科 · 手指','我手指上长了个小疙瘩，摸着有点糙。','有些类型的 HPV 会引起寻常疣。手指上长了疣，尽量别去抠它。','点裂口封住援军。留一张屏障，挡住大魔王的突袭。'],
 [1,'淋巴回流','查体 · 颈部淋巴结','医生，您刚才摸我脖子，是在看什么呀？','我在检查淋巴结。附近组织里的抗原会随淋巴液到这里，免疫细胞在这儿识别它们。','点紫色信使接收增援，树突状细胞可以帮你接应。'],
 [2,'隐窝伏击','耳鼻喉科 · 口咽','这几天咽口水的时候，嗓子有点疼。','扁桃体表面有些小凹陷，叫隐窝。部分口咽癌与 HPV 有关，但嗓子疼有很多原因，光凭这一点判断不了。','点开隐窝。倒计时结束，周围九格的伙伴都会受伤！'],
 [3,'声带逆流','耳鼻喉科 · 喉部','今天早上打电话，说着说着，嗓子就哑了。','声音嘶哑有很多原因。这个病例里，喉乳头状瘤影响了声带振动。这类病变常和 HPV 6 型或 11 型有关。','注意风向，点声波震散黏液，帮伙伴稳住阵脚。'],
 [4,'旧址再现','宫颈筛查 · 后来复查','上次的报告我也带来了。跟这次比，有变化吗？','这次又查出了同一种高危型 HPV。我们把两次的结果放在一起看，再决定接下来怎么检查。','五路各有机关。盯住金圈，派记忆 T 细胞追击。'],
 [4,'双重干扰','复诊 · 宫颈细胞','两次都查出来了，我是得癌症了吗？','查出 HPV 不等于得了癌症。高危型 HPV 持续感染可能引起癌前病变，后续要结合检查结果来判断。','先点紫锁，再点分裂中的细胞团，别让它们蔓延。'],
 [4,'最后一格','宫颈筛查 · 两份记录','我最近挺好的，没觉得哪儿不舒服。','她两次来都没觉得不舒服。把报告放在一起，才能看到同一种高危型 HPV 又出现了。','王冠碎了，它还在！盯住它落地的三路，打完最后一段。']
].map(([site,name,visit,quote,doctor,tip])=>({site,name,visit,quote,doctor,tip}));
const kingSlots=[1,2,7,9,12,13,16,19,20],kingRows=[0,1,2,3,4];
const kingSkills=[
 ['mark','slam','mark'],['rift','slam','rift'],['signal','slam','signal'],
 ['pot','slam','pot'],['wind','mucus','slam','wind'],
 ['mark','rift','signal','pot','wind'],['lock','split','slam','split'],
 ['wind','pot','lock','split','slam','signal','rift','mucus']
];
const kingNames={mark:'交界异常',slam:'重击',rift:'表皮裂口',signal:'淋巴信使',pot:'隐窝',wind:'气流',mucus:'黏液柱',lock:'E6 紫锁',split:'E7 分裂'};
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
  airUntil:-1,ready:0,boost:0,tag:0,banner:'',until:0,damage:0,count:0,move:null};
 for(const [i,col,r] of save.team)kingUnit(i,col,r);
 for(const r of [1,3])if(!king.units.some(u=>u.i===1&&u.r===r)){
  const col=[0,1,2,3,4,5].find(j=>!kingAt(j,r));if(col!=null)kingUnit(1,col,r)
 }
 for(const i of [1,19,20,1,7,n===2?13:9])kingDeal(i,true)
}
function kingAdvance(){
 const k=king;
 if(k.n===7){
  try{localStorage.setItem('epiwatch.zone.10','1');localStorage.setItem(kingKey,JSON.stringify(kingStart()));localStorage.setItem('epiwatch.king.v1','null')}catch{localOK=false}
  kingMode('win');return
 }
 k.save={n:k.n+1,team:k.units.filter(u=>u.hp>0).map(u=>[u.i,u.col,u.r]),spent:k.n===4?[]:k.spent};
 try{localStorage.setItem(kingKey,JSON.stringify(k.save))}catch{localOK=false}
 kingRestore(true)
}
const kingAt=(col,r)=>king.units.find(u=>u.col===col&&u.r===r&&u.hp>0);
const kingRange=r=>Math.abs(r-king.row)<=1;
function kingUnit(i,col,r){
 const u={i,col,r,hp:i===7?5:2,mute:0,next:0,last:-3,arc:0};king.units.push(u);return u
}
function kingHint(s,d=3){king.banner=s;king.until=king.t+d}
function kingFx(x,y,s,color='#ffe88a'){king.fx.push({x,y,s,color,t:king.t})}
function kingDeal(i,initial=false){
 const k=king;
 if(i==null){
  const pool=[1,20,1,7,9,1,19,2,16,1,12,k.n===2?13:20];
  i=pool[k.draw++%pool.length]
 }
 if(k.cards.length>=9){
  const gone=k.cards.findIndex(v=>v!==k.selected);k.cards.splice(gone,1)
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
 k.shots.push({x:xs[u.col],y:ys[u.r],r:u.r,target,dmg,t:k.t,arc,i:u.i})
}
function kingSpawn(r,kind='p',x=1290){
 const hp=({p:20,g:48,f:32,flakes:31,rush:18})[kind];
 king.mobs.push({r,kind,hp,x,hit:-1,slow:0});king.count++
}
function kingDamage(u,d){
 u.hp-=d;kingFx(xs[u.col],ys[u.r],u.hp>0?'受击':'击破','#ff9778')
}
function kingAir(){
 const k=king;
 if(k.mode!=='field'||phase==='lost'||paused||k.airUntil<k.t||k.ready>k.t)return;
 k.ready=k.t+9;k.pulse=k.t;k.events=k.events.filter(v=>v.type!=='mucus'&&v.type!=='wind');
 for(const u of k.units)u.mute=k.t;
 for(const m of k.mobs)if(kingRange(m.r)){m.hp-=30;m.x=Math.min(1260,m.x+100)}
 k.wind=0;kingHurt(54,k.row);kingHint('声波击退了三路敌人，黏液也被震散了。')
}
function kingTap(x,y){
 const k=king;
 if(k.mode!=='field'||paused)return;
 const r=ys.findIndex(v=>Math.abs(v-y)<68),col=xs.slice(0,6).findIndex(v=>Math.abs(v-x)<98);
 const v=k.events.find(v=>v.type==='signal'&&Math.hypot(x-v.x,y-ys[v.r])<65);
 if(v)return kingResolve(v,true);
 const event=k.events.find(v=>v.col===col&&v.r===r&&!['wind','slam'].includes(v.type));
 if(event)return kingResolve(event,true);
 if(r<0)return;
 const u=kingAt(col,r),card=k.selected;
 if(card){
  if(card.i===2||card.i===12){
   const m=k.mobs.find(m=>m.r===r&&Math.abs(m.x-x)<108);
   if(m){m.hp-=55;m.hit=k.t}
   else if(kingRange(r)&&x>=1260)kingHurt(card.i===2?35:48,r);
   else return kingHint('点一个移动目标，或直接点右侧的大魔王。')
  }else{
   if(col<0)return kingHint('把伙伴放到左侧六列的空格。');
   if(u)return kingHint('这里已有伙伴。点空格部署，或再点一下卡牌取消。');
   kingUnit(card.i,col,r)
  }
  k.cards.splice(k.cards.indexOf(card),1);k.selected=null;return
 }
 if(!u)return;
 if(k.remove){kingDamage(u,9);k.units=k.units.filter(v=>v.hp>0);k.remove=false;return}
 if(u.i===1&&u.mute<=k.t){
  if(u.arc>k.t)return kingHint('抛射还要等 '+Math.ceil(u.arc-k.t)+' 秒。',1);
  const target=kingRange(r)?null:k.mobs.find(m=>m.r===r);
  if(!target&&!kingRange(r))return kingHint('等大魔王跳到这一行再抛射。',1.5);
  u.arc=k.t+9;kingFire(u,target,32,true)
 }
}
function kingCast(type){
 const k=king,t=k.t,r=k.row,rows=[r-1,r,r+1];
 k.spell=type;k.stamp=t;
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 const available=kingRows.flatMap(row=>xs.slice(0,6).map((_,col)=>({r:row,col})))
  .filter(a=>!k.events.some(v=>a.r===v.r&&a.col===v.col));
 const put=(p,delay,extra={})=>{if(p)k.events.push({...p,type,at:t+delay,born:t,...extra})};
 const free=available.filter(a=>!kingAt(a.col,a.r));
 if(type==='slam'){
  const lane=pick(rows.filter(row=>k.units.some(u=>u.r===row)))??r;
  put({col:5,r:lane},3.8);kingHint('第 '+(lane+1)+' 路要挨重击！前排放屏障，保护后面的伙伴。',3.8)
 }else if(type==='signal'){
  for(const row of rows)put({col:-1,r:row},9,{x:1240});
  kingHint('点紫色信使领增援。树突状细胞能自动接应相邻三路。',4)
 }else if(type==='wind'||type==='mucus'){
  k.airUntil=t+9;k.wind=type==='wind'?(k.direction===1?-1:1):0;
  if(k.wind){
   k.direction=k.wind;put({col:-1,r},4,{dir:k.wind});
   kingHint((k.wind>0?'呼气，向右推一格':'吸气，向左拉一格')+'，边缘伙伴退回传送带。点声波抵消。',4)
  }else{
   for(const row of [r-1,r+1]){
    put({col:5,r:row},7);
    for(const u of k.units)if(u.r===row)u.mute=t+7
   }
   kingHint('黏液让两路停火。点黏液柱，或用声波一起清除。',5)
  }
 }else{
  const count=type==='pot'?3:type==='rift'||type==='mark'?2:1;
  const hints={pot:'快点开隐窝！倒计时结束，周围九格会被炸掉。',rift:'点红色裂口封住援军，别让带屑颗粒钻进来。',mark:'点红圈处理异常格，朗格汉斯细胞能帮你标记。',lock:'点两次紫锁解除 E6 干扰，恢复伙伴的攻击。',split:'点开分裂中的细胞团，阻止 E7 干扰扩大。'};
  kingHint(hints[type],4);
  for(let j=0;j<count;j++){
   const band=free.filter(a=>a.col===3+Math.floor(t/7)%3);
   const spots=type==='mark'&&band.length?band:type==='lock'?available.filter(a=>kingAt(a.col,a.r)):free;
   const p=pick(spots.length?spots:available);if(!p)break;
   for(const a of [available,free])if(a.includes(p))a.splice(a.indexOf(p),1);
   const delay=type==='pot'?10+j*1.3:type==='split'?6:8;
   put(p,delay,{left:type==='lock'?2:1,friend:j===0||Math.random()<.42});
   if(type==='lock'&&kingAt(p.col,p.r))kingAt(p.col,p.r).mute=t+delay
  }
 }
}
function kingResolve(v,ok){
 const k=king,x=xs[v.col],y=ys[v.r],type=v.type;
 if(ok&&v.left>1){v.left--;kingFx(x,y,'再点一次');return}
 k.events.splice(k.events.indexOf(v),1);
 if(type==='signal'){
  if(ok){kingDeal(Math.random()<.5?1:20);k.boost=k.t+4;kingFx(v.x,y,'接应成功','#8fffef')}
  return
 }
 if(type==='wind'){
  for(const row of [v.r-1,v.r,v.r+1]){
   const list=k.units.filter(u=>u.r===row).sort((a,b)=>v.dir*(b.col-a.col));
   for(const u of list){
    const dest=u.col+v.dir;
    if(dest<0||dest>=6){
     // Displace edge units onto the belt so full lanes can move.
     kingDeal(u.i);u.hp=0;kingFx(xs[u.col],ys[row],'回到传送带','#86ffdc');continue
    }
    if(!kingAt(dest,row)&&!k.events.some(e=>e.col===dest&&e.r===row)){
     u.from=u.col;u.col=dest;u.moved=k.t
    }
   }
  }
  k.wind=0;kingHint('气流推移了三路，越界的伙伴会回到传送带。');return
 }
 if(type==='slam'){
  const u=k.units.filter(u=>u.r===v.r&&u.hp>0).sort((a,b)=>b.col-a.col)[0];
  if(u)kingDamage(u,3);k.beam={r:v.r,t:k.t};return
 }
 if(type==='mucus'||type==='lock'){
  for(const u of k.units)if(u.r===v.r&&(type==='mucus'||u.col===v.col))u.mute=k.t;
  if(type==='lock'&&!ok&&kingAt(v.col,v.r))kingDamage(kingAt(v.col,v.r),1);return
 }
 if(type==='pot'){
  if(ok){
   if(v.friend){kingDeal(16);kingFx(x,y,'中性粒细胞 +1','#abffda')}
   else kingSpawn(v.r,'p',x)
  }else{
   for(const u of k.units)if(Math.abs(u.r-v.r)<=1&&Math.abs(u.col-v.col)<=1)kingDamage(u,10);
   k.blast={x,y,t:k.t}
  }
 }else if(ok){
  kingFx(x,y,type==='rift'?'已封口':'已标记');
  if(type!=='rift')k.tag=k.t+5
 }else{
  kingSpawn(v.r,type==='rift'?'flakes':'g',Math.max(310,x));
  if(type==='split')kingSpawn(v.r===4?3:v.r+1,'g',Math.max(310,x))
 }
}
function kingCombat(dt){
 const k=king,n=k.n,t=k.t+=dt;
 if(t>=k.deal){kingDeal();k.deal=t+3.55}
 for(let j=0;j<k.cards.length;j++){
  const v=k.cards[j];v.x=Math.max(92+140*j,v.x-340*dt)
 }
 if(k.siege&&t>=k.siege.until){
  const v=k.siege;
  const front=k.units.filter(u=>u.r===v.r&&u.hp>0).sort((a,b)=>b.col-a.col);
  // A placed barrier absorbs the wave, otherwise the two frontmost defenders are struck.
  if(front[0])kingDamage(front[0],3);
  if(front[1]&&front[0].i!==7)kingDamage(front[1],2);
  k.beam={t,r:v.r};k.siege=null
 }
 if(t>=k.shift){
  k.old=k.row;k.row=k.row===2?(Math.random()<.5?1:3):k.row===1?3:2;
  if(n>=2&&k.units.length>=12){
   const lanes=kingRows.filter(kingRange);
   const count=r=>k.units.filter(u=>u.r===r).length;
   const r=lanes.sort((a,b)=>count(b)-count(a))[0];
   k.siege={r,until:t+5};
   kingHint('第 '+(r+1)+' 路蓄力！点同路浆细胞抛射打断，或在最前面放屏障。',5)
  }
  k.jump=t;k.shift=t+10+Math.random()*3
 }
 if(t>=k.spawn){
  const j=k.wave++,r=(2+j*3+Math.floor(j/5))%5;
  const kind=j%5===3?'g':n===4&&j%3===1?'rush':j%10===9?'f':'p';
  kingSpawn(r,kind);
  if(j%3===2||n>4&&j%4===0)kingSpawn((r+2)%5,'p');
  k.summon=t;k.spawn=t+Math.max(2.7,3.85-n*.12-Math.floor(t/65)*.18)
 }
 if(t>=k.cast){
  const list=kingSkills[n];kingCast(list[k.seq++%list.length]);
  k.cast=t+(n===6?7:8.6)
 }
 for(const v of k.events.slice()){
  if(v.type==='signal'){
   v.x-=dt*128;
   if(k.units.some(u=>u.i===13&&Math.abs(u.r-v.r)<=1&&u.mute<=t&&Math.abs(v.x-xs[u.col])<145)){kingResolve(v,true);continue}
  }
  if(v.at<=t)kingResolve(v,false)
 }
 for(const u of k.units){
  if(u.hp<=0||u.mute>t||u.next>t)continue;
  const x=xs[u.col],r=u.r;
  if(u.i===19){
   const v=k.events.find(e=>['split','mark'].includes(e.type)&&Math.abs(e.r-r)<=1);
   if(v)kingResolve(v,true);
   if(kingRange(r))k.tag=t+3;
   for(const m of k.mobs)if(Math.abs(m.r-r)<=1)m.slow=t+2;
   u.last=t;u.next=t+5;continue
  }
  if(u.i===7||u.i===13)continue;
  const melee=u.i===9||u.i===16;
  const targets=k.mobs.filter(m=>m.hp>0&&Math.abs(m.r-r)<(u.i===9?2:1)&&(melee?Math.abs(m.x-x)<200:m.x>x-25)).sort((a,b)=>a.x-b.x);
  const boss=kingRange(r)&&(!melee||u.col===5);
  if(!boss&&!targets.length)continue;
  const marked=k.tag>t&&u.i===20&&boss;
  if(u.i===16&&targets.length)for(const m of targets)kingFire(u,m,20);
  else kingFire(u,marked?null:targets[0]||null,marked?37:u.i===1?10:20);
  u.next=t+(u.i===1?2.2:melee?3.8:4.6)*(k.boost>t?.66:1)
 }
 k.shots=k.shots.filter(s=>{
  const m=s.target,speed=s.arc?670:860;
  if(m?.hp<=0)return false;
  s.x+=speed*dt;
  if(s.x<(m?m.x:1330)-18)return true;
  if(m){m.hp-=s.dmg;m.hit=t}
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
  const u=k.units.find(u=>u.r===m.r&&u.hp>0&&xs[u.col]<=m.x+3&&xs[u.col]>m.x-64);
  if(u){
   if(!(m.bite>t)){kingDamage(u,1);m.bite=t+1.55}
  }else m.x-=dt*(m.kind==='rush'?111:m.kind==='g'?53:70)*(m.slow>t?.55:1);
  if(m.x<95){
   if(k.spent.includes(m.r)){kingMicStop();phase='lost';k.failed=m.r;return}
   k.spent.push(m.r);for(const other of k.mobs)if(other.r===m.r)other.hp=0;
   k.rescue={t,r:m.r}
  }
 }
 k.mobs=k.mobs.filter(m=>m.hp>0);k.units=k.units.filter(u=>u.hp>0);k.fx=k.fx.filter(v=>t-v.t<.76)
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
