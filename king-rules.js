'use strict';
// Boss encounter adapters for the chapter combat, terrain and unit rules.
function kingLaser(r){
 const row=king.units.filter(u=>u.r===r&&u.hp>0);
 const wall=row.filter(u=>u.i===7).sort((a,b)=>b.col-a.col)[0];
 if(wall)kingDamage(wall,2);
 else for(const u of row)kingDamage(u,1);
 king.beam={r,t:king.t,x:wall?xs[wall.col]:102}
}
function kingSignal(v,ok){
 const batch=v.batch,k=king;
 if(ok){
  batch.got++;kingFx(v.x,ys[v.r],batch.got+' / 3','#abffed');
  if(batch.got===3){
   kingDeal(20);k.boost=k.t+5;kingHint('三枚信号已接齐！记忆 T 加入，伙伴加速 5 秒。')
  }
 }else if(!batch.penalty){
  batch.penalty=true;
  const drop=Math.ceil(k.cards.length/2);
  for(let j=0;j<drop;j++){
   const [card]=k.cards.splice(Math.floor(Math.random()*k.cards.length),1);
   if(card===k.selected)k.selected=k.move=null
  }
  kingHint('漏接信号，随机失去 '+drop+' 张卡。',4)
 }
}
function kingMark(){
 const k=king,vertical=k.vertical,at=k.t+9,id=vertical?8:3;
 k.vertical=!vertical;
 // Do not layer two independent timed objectives on the same cell.
 const centers=[];
 for(const r of kingRows)for(let col=2;col<=(vertical?5:4);col++){
  if(vertical&&(r===0||r===4))continue;
  if(k.events.some(v=>vertical?v.col===col&&Math.abs(v.r-r)<=1:v.r===r&&Math.abs(v.col-col)<=1))continue;
  centers.push({r,col})
 }
 if(!centers.length)return;
 const {r,col}=centers[Math.floor(Math.random()*centers.length)];
 for(const j of [-1,0,1]){
  const kind=j===0?(k.n===4?'pap':k.n===0||k.n>=5?(vertical?'persist':'cluster'):null):null;
  k.events.push({type:'infection',kind,r:r+(vertical?j:0),col:col+(vertical?0:j),born:k.t,active:at,at:at+(kind==='pap'?12:17),id,hp:kind==='persist'?40:20,center:j===0})
 }
 kingDeal(id);
 kingHint((vertical?'竖向三格，驻留 T':'横向三格，效应 T')+' 已送到。放在中间可换回原卡，9 秒后感染。',7)
}
function kingInfections(u){
 const k=king,t=k.t;
 const active=k.events.filter(v=>v.type==='infection'&&v.active<=t);
 const near=v=>Math.abs(u.col-v.col)<=1&&Math.abs(u.r-v.r)<=1;
 if(u.i===19){
  for(const v of active)if(Math.abs(u.r-v.r)<=1&&!v.mark){
   v.mark=true;kingFx(xs[v.col],ys[v.r],'标记')
  }
  return
 }
 const v=active.filter(v=>u.i===20?(v.mark||near(v)):near(v)&&(u.i===3?v.r===u.r:u.col===v.col))
  .sort((a,b)=>a.at-b.at||Number(b.center)-Number(a.center))[0];
 if(!v)return false;
 if(u.i===20&&v.mark||v.hp<=20)kingResolve(v,true);
 else{v.hp-=20;kingFx(xs[v.col],ys[v.r],'还剩一层')}
 u.last=t;u.next=t+period[u.i]*(nearbyHelper(u)?2/3:1);
 k.trace={x:xs[u.col],y:ys[u.r],tx:xs[v.col],ty:ys[v.r],t,i:u.i};
 return true
}
function kingBlocked(col,r){
 return blocks.some(b=>b.row===r&&b.col===col&&b.end>king.t)
}
function kingEventTick(dt){
 const k=king,t=k.t;
 fields=fields.filter(f=>f.until>t);blocks=blocks.filter(b=>b.end>t);
 k.opened=k.opened.filter(v=>t-v.opened<.42);
 updateHazards(dt);advanceAir();
 for(const v of k.events)if(v.type==='mucus')for(const u of units)if(u.r===v.r)u.sticky=v.at;
 for(const v of k.events.slice()){
  if(v.type==='signal'){
   if(t<v.start)continue;
   const tree=units.find(u=>u.i===13&&u.mute<=t&&Math.abs(u.r-v.r)<=1&&Math.abs(v.x-xs[u.col])<145);
   if(tree&&!v.helped){
    tree.last=t;v.helped=true;v.at+=1.7;kingFx(v.x,ys[v.r],'接力延时','#afffe4')
   }
   v.x=Math.max(150,v.x-dt*(v.helped?125:205))
  }
  if(v.type==='infection'&&!v.extend&&fields.some(f=>f.ifn&&f.row===v.r&&Math.abs(v.col-f.col)<=1)){
   v.at+=5;v.extend=true
  }
  if(v.kind==='cluster'&&!v.spread&&!v.mark&&t>=v.active+6){
   v.spread=true;
   const r=[v.r-1,v.r+1].find(i=>kingRows.includes(i)&&!k.events.some(e=>e.col===v.col&&e.r===i));
   if(r!==undefined){
    k.events.push({type:'infection',r,col:v.col,born:t,active:t,at:t+15,hp:20});
    kingFx(xs[v.col],ys[r],'新增红格')
   }
  }
  if(v.at<=t)kingResolve(v,false)
 }
}
function kingSupport(u){
 const k=king,t=k.t,x=xs[u.col];
 if([3,8,20].includes(u.i)&&(kingInfections(u)||u.i!==20))return true;
 if(u.i===19){
  kingInfections(u);
  if(kingRange(u.r))k.tag=t+3;
  for(const m of foes)if(Math.abs(m.r-u.r)<=1)m.slow=t+2;
  u.last=t;u.next=t+4;return true
 }
 if(u.i===9){
  blocks=blocks.filter(b=>{
   if(Math.abs(b.col-u.col)>1||Math.abs(b.row-u.row)>1)return true;
   kingFx(xs[b.col],ys[b.row],'清屑');u.last=t;return false
  })
 }
 if(u.i===15){
  const m=foes.find(m=>m.hp>0&&m.kind!=='film'&&!(m.held>t)&&Math.abs(m.r-u.r)<=1&&Math.abs(m.x-x)<115);
  if(m){m.held=t+3;if(m.k==='strep'&&m.wind!=null)windChain(m);u.next=t+period[15];u.last=t;kingFx(m.x,ys[m.r],'网住')}
  return true
 }
 if(u.i===17||u.i===18){
  airAction(u);u.next=Math.max(t+.15,u.due);return true
 }
 return [7,11,13,14].includes(u.i)
}
function kingMoveMob(m,dt){
 const k=king,t=k.t;
 if(m.held>t||m.kind==='film')return;
 if(m.pushTime>0){
  const step=Math.min(m.pushTime,dt),dx=m.push*step/m.pushTime;
  m.x=Math.min(1280,m.x+dx);m.push-=dx;m.pushTime-=step;return
 }
 if(m.k==='strep'){moveChain(m,dt);return}
 if(m.kind==='fork')takeFork(m);
 const wet=fieldHit(m);
 let scale=1;
 if(m.kind==='flakes'||m.kind==='lobber')scale=specialUpdate(m,dt);
 else if(nodeHP[m.k]){
  const keeper=m.k==='complex'&&nodeKeeper(m);
  scale=nodeSpeed(m);
  if(keeper&&m.hp===0){kingDeal(1);kingFx(xs[keeper.col],ys[keeper.row],'留存补给')}
 }else if(m.kind==='rush'&&!wet&&kingRange(m.r))scale=2.15;
 if(kingRange(m.r)&&k.events.some(v=>v.kind==='pap'&&t>=v.active))scale*=1.4;
 if(!scale||m.hp<=0)return;
 const u=units.find(u=>u.r===m.r&&u.hp>0&&xs[u.col]<=m.x+3&&xs[u.col]>m.x-64);
 if(m.kind==='plug'){
  if(u){u.mute=Math.max(u.mute,t+.25);m.stuck=true;return}
  m.stuck=false;if(Math.floor(t/4)%2===1)return
 }
 if(u){
  if(!(m.bite>t)){kingDamage(u,1);m.bite=t+1.55}
 }else m.x-=dt*(m.kind==='g'?53:70)*scale*(wet?1/3:m.slow>t?.55:1)
}
function kingTapCard(card,col,r,x,y){
 const k=king,t=k.t,i=card.i,u=kingAt(col,r);
 const cell=k.events.find(v=>v.type==='infection'&&v.r===r&&v.col===col);
 if(i===2){
  const m=foes.find(m=>m.r===r&&Math.abs(m.x-x)<108);
  if(m){m.hp-=55;m.hit=t;if(m.k==='film')kingFx(m.x,ys[r],'路线恢复')}
  else if(kingRange(r)&&x>=1260)kingHurt(35,r);
  else return kingHint('中和抗体要对准移动目标、菌膜或大魔王。')
 }else if(i===12){
  if(!cell||cell.active>t)return kingHint('NK 细胞要对准已经出现的红条感染格。');
  if(cell.hp>20)cell.hp-=20;else kingResolve(cell,true)
 }else if(col<0)return kingHint('请选左侧六列。');
 else if(i===4||i===6){
  fields.push({col,row:r,ifn:i===4,slow:i===6,until:t+(i===4?10:8)})
 }else if(i===10){
  if(!k.move){
   if(!u||u.i===7)return kingHint('先选要调动的伙伴，再点空格。');
   k.move=u;return kingHint('点一个空格，让伙伴过去。')
  }
  if(!units.includes(k.move)){k.move=null;return}
  if(u||kingBlocked(col,r))return kingHint('换一个没有碎屑的空格。');
  Object.assign(k.move,{row:r,col,next:t,due:t});k.move=null
 }else{
  if(kingBlocked(col,r))return kingHint('这里有碎屑。用吞噬清理，或让巨噬细胞清除。');
  if(u){
   if(!cell||cell.id!==i||!cell.center||u.i===i)return kingHint('这里已有伙伴，先清理或换个空格。');
   units.splice(units.indexOf(u),1)
  }
  kingUnit(i,col,r)
 }
 k.cards.splice(k.cards.indexOf(card),1);k.selected=null;
 if(u&&cell?.center&&cell.id===i&&u.i!==i)kingDeal(u.i)
}
function kingRiftDown(e){
 const k=king;k.drag=null;k.skip=false;
 if(k.mode!=='field'||paused||phase==='lost')return;
 const [x,y]=point(e);
 for(const h of k.events)if(h.type==='rift'){
  const d=endAt(h,x,y);if(d){k.drag={h,d,id:e.pointerId};world.setPointerCapture?.(e.pointerId);return}
 }
}
function kingRiftUp(e){
 const k=king,a=k.drag;k.drag=null;
 if(!a||a.id!==e.pointerId||paused||k.mode!=='field')return;
 if(k.events.includes(a.h)&&endAt(a.h,...point(e))===-a.d){kingResolve(a.h,true);k.skip=true}
}
