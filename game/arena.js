'use strict';
const world=$('#world'),c=world.getContext('2d');
const xs=[202,398,594,780,970,1160,1350,1550],ys=[254,389,522,656,792];
const deck=[
 ['线粒体',50,12,'占一格，每 9 秒弹出 25 ATP。点金色小球才能入账。靠后放，把前排留给免疫细胞。'],
 ['浆细胞',75,9,'每 3 秒直射 10 点。点金弧抛射 20 点，锁定同路最远的颗粒，追踪转弯，单独冷却 8 秒。'],
 ['中和抗体',25,0,'点选移动颗粒或隐窝菌膜，从上方投下抗体，造成 20 点伤害。'],
 ['效应 T',50,1,'攻击本格或左右相邻的带红条的感染格。伸手接触目标后，冷却 5 秒。'],
 ['干扰素',25,7,'点一个格子，覆盖同路相连的 3 格。范围内已有和未来 10 秒内出现的感染格各多 5 秒，不能叠加。'],
 ['吞噬清理',0,-1,'点友方单位或碎屑，伸出伪足将它包住。布阵时全额退费并重置该卡，开战后不退费，保留冷却。'],
 ['黏膜 IgA',25,-2,'选一格铺开蓝色黏附区，覆盖同路左中右三格，持续 8 秒。颗粒速度降至三分之一，压住冲刺，并能在岔口阻止换路。'],
 ['上皮屏障',50,-3,'放在颗粒前方，首次接触后挡住同格所有移动目标 4 秒。破裂前会出现裂纹。'],
 ['驻留 T',75,5,'守住同一列上中下三格，每 4 秒处理一个感染格。适合在交界反复出现的位置设防。'],
 ['巨噬细胞',50,6,'每 6 秒近战 20 点，清屑首回收 25 ATP。邻近凋亡细胞可自动胞葬。被屏障或 IgA 留住的三颗团可以整团吞。'],
 ['趋化因子',25,11,'先点一名免疫细胞，再点任意空格，让它换路。到位后立即恢复自动攻击。不能搬动线粒体或屏障。'],
 ['辅助 T',50,3,'相邻四格的自动攻击间隔缩短三分之一，不叠加。还可以替相邻单位挡一次球，冷却 10 秒。'],
 ['NK 细胞',50,10,'直接点一个有红条的感染格，立即处理一次，不占格子。目标有干扰素延时，冷却缩短到 5 秒。']
];
const cooldown=[6,8,3,7,14,0,12,15,10,9,8,12,16];
const period=[9,3,0,5,0,0,0,0,4,6,0,0,0];
const species=['flakes','lobber','fork','rush','junction'];
const terrain=[
 ['剥落带','带屑颗粒','从第五列裂口钻出，沿途留下 7 秒禁放区。巨噬细胞每波首次清屑可回收 ATP，吞噬工具也能清理。'],
 ['支援受阻','投球干扰者','右侧干扰源会抛出干扰球，暂停本路最后方单位 6 秒。点亮圈支付 25 ATP 保护它，或用抛射提前截断。'],
 ['隐窝岔口','岔路颗粒','第四列褶皱挡住直射。抛射可以追过弯，黏膜 IgA 能封住岔口阻止换路。'],
 ['声带节拍','冲刺颗粒','发声时第 2、4 路的冲刺颗粒加速，呼吸时中路加速。用黏膜 IgA 预铺减速区。'],
 ['移动交界','交界感染格','亮线在第 4 至 6 列移动，感染格在亮线上出现。点效应 T，再点同一路空格，可免费调位，冷却 5 秒。']
];
const shortNames={p:'小病毒',rupture:'破膜预警',g:'三颗',f:'末波旗手',t:'感染格',special:'地形'};
let crypt=null,gear;
let salvage=false,biome=0,docs,blocks,focus,loss,script;
const joint=()=>projectedCol(waveTime());
const voice=()=>waveTime()%8<4;
function newUnit(i,col,row){
 return {i,col,row,canBrace:i===16,last:-10,due:time+(i===0?9:.15),charge:0,cover:0,mute:0,move:0,guard:0}
}
function makeDocs(){return ys.map((_,row)=>({row,x:51,state:'ready',start:0}))}
function docUpdate(dt){
 for(const doctor of docs){
  if(doctor.state==='ready'&&foes.some(f=>f.hp>0&&f.row===doctor.row&&f.k!=='t'&&f.x<=99)){
   doctor.state='running';doctor.start=time;tell('第 '+(doctor.row+1)+' 路，FBH小医生出发！')
  }
  if(doctor.state!=='running')continue;
  const left=doctor.x-60;
  doctor.x+=735*dt;
  for(const f of foes)if(f.hp>0&&f.row===doctor.row&&f.x>=left&&f.x<=doctor.x+52){
   f.hp=0;effect(f.x,ys[f.row],'hit','', '#8afbea')
  }
  if(doctor.x>1750)doctor.state='spent'
 }
}
function fieldHit(f){return fields.some(v=>v.slow&&v.until>time&&v.row===f.row&&Math.abs(f.x-xs[v.col])<285)}
function addBlock(row,col){
 if(col<0||units.some(u=>u.col===col&&u.row===row))return;
 const b=blocks.find(v=>v.row===row&&v.col===col);
 if(b)b.end=time+7;else blocks.push({col,row,end:time+7})
}
function launch(u){
 if(u.charge>time){tell('抛射冷却还剩 '+Math.ceil(u.charge-time)+' 秒。');return}
 const f=foes.filter(f=>f.hp>f.res&&f.k!=='t'&&f.row===u.row&&f.x>xs[u.col]).sort((a,b)=>(b.k==='film')-(a.k==='film')||b.x-a.x)[0];
 if(!f){tell('右侧暂无可锁定的颗粒。');return}
 shoot(f,xs[u.col],ys[u.row],'arc');u.last=time;u.charge=time+8;
 tell('已锁定本路远端颗粒，抛射冷却 8 秒。')
}
function isFast(f){return f.species==='rush'&&(larynx?(voice()?[1,ys.length-2].includes(f.row):central(f.row)):voice()?[1,3].includes(f.row):f.row===2)}
function specialUpdate(f,dt){
 if(f.k!=='special')return 1;
 if(isReveal()&&f.species==='fork'){revealFork(f);return 1}
 if(crypt&&f.species==='fork'){takeFork(f);return 1}
 if(f.species==='flakes'){
  const col=xs.findIndex(x=>x+91>f.x);
  if(col!==f.prior){addBlock(f.row,f.prior);f.prior=col}
  return .94
 }
 if(f.species==='lobber'&&!f.sent){
  if(!f.target&&time-f.born<1.45)f.target=units.filter(u=>u.row===f.row).sort((a,b)=>a.col-b.col)[0];
  if(f.target&&(!units.includes(f.target)||f.target.row!==f.row)){
   if(units.includes(f.target))link(f.x,ys[f.row],'避开投球');
   f.target=null;f.sent=true;return 1
  }
  if(time-f.born>=4){
   f.sent=true;
   if(f.target){
    const u=f.target;
    const cover=nearbyHelper(u,true);
    if(u.guard<=time&&cover){cover.cover=time+10;cover.last=time;link(xs[u.col],ys[u.row],'辅助 T 挡球')}
    else if(u.guard>time){effect(xs[u.col],ys[u.row],'pop','已挡下');u.guard=0}
    else{u.mute=time+6;u.due=Math.max(time,u.due)+6;effect(xs[u.col],ys[u.row],'pop','暂停 6 秒','#ff906d')}
   }
  }
  return 0
 }
 if(f.species==='fork'&&!f.switched&&!f.bound&&f.x<=xs[3]){
  if(fieldHit(f)){f.bound=true;link(xs[3],ys[f.row],'封住岔口');return 1}
  f.old=f.row;f.row=f.turn;f.switched=time;effect(xs[3],ys[f.row],'pop','换路')
 }
 if(isFast(f)){
  if(fieldHit(f)){if(!f.bound){link(f.x,ys[f.row],'冲刺中断');f.bound=true}return 1}
  return 2.65
 }
 return 1
}
function enemyY(f){return f.switched?lerp(ys[f.old],ys[f.row],clamp((time-f.switched)/.42)):ys[f.row]}
let time,units,foes,shots,coins,fx,fields,atp,miss,sel,chosen,clock,next,phase,paused,sky,info,until,series,earned,previous=0,readyState=false;
function tell(s){info=s;until=time+3.4}
function pause(v){paused=v}
function cardPrice(i){return isReveal()?0:nodeMode()&&i===10&&nodeState.free?0:deck[i][1]}
function reset(){
 airDrops=[];airSweeps=[]
 nodeState=newNodeState();gear={pick:-1,ready:[0,0],row:-1,until:0,used:[0,0]};
 salvage=true;wave=0;links=0;bonus=0;practice=false;time=0;units=[];foes=[];shots=[];coins=[];fields=[];fx=[];hazards=[];atp=startingATP();miss=0;sel=-1;chosen=nodeMode()?0:biome===3?1:2;next=0;series=0;sky=stage?4:6;clock=0;earned=0;phase='plan';pause(false);docs=makeDocs();blocks=[];focus=null;loss='';script=sequence();
 cd=deck.map(()=>0);applied=cooldown.slice();carrier=null;
 describe(picks[0]);
 tell(planTip())
}
function describe(i){hover=i}
function start(){
 if(phase==='pick')return confirmDeck();
 if(phase==='done'||phase==='lost'){reset();return}
 if(phase==='plan'){practice=series>0;phase='play';clock=0;pause(false);tell(stage||crypt||larynx||cervix?planTip():terrain[biome][2])}else pause(!paused)
}
function point(e){
 const r=world.getBoundingClientRect(),s=Math.min(r.width/1672,r.height/941);
 return [(e.clientX-r.left-r.width/2)/s+836,(e.clientY-r.top-r.height/2)/s+470.5]
}
const stepWidth=()=>1256/(picks.length+1);
function cardAt(x,y){
 
 if(y<8||y>126||x<214)return -1;
 return [...picks,5][Math.floor((x-214)/stepWidth())]??-1
}
function effect(x,y,kind,msg='',color='#ffd85a'){fx.push({x,y,kind,msg,color,t:time})}
function spawn(row,k,col=4){
 if(k==='relay'||k==='apoptotic')return nodeSpawn(row,k);
 if(k==='rupture'){hazards.push({row,col,x:xs[col],at:time+4});return}
 const type=k==='special'?species[biome]:null;
 if(type==='junction'){k='t';col=joint()}
 const kind=k;
 if(k==='persist'||k==='cluster'){k='t';col=joint()}
 const pap=k==='pap';if(pap)k='t';
 const fixed=k==='t';
 if(fixed&&foes.some(f=>f.row===row&&f.col===col&&f.k==='t'))return;
 const f={species:type,pap,k,kind,row,col,origin:row,leg:0,turn:crypt&&type==='fork'?col:row===4?3:row+1,prior:4,x:fixed?xs[col]:type==='flakes'?xs[4]:1580,born:time,hp:life[k],max:life[k],res:0,deadline:time+12,hit:-10};
 if(kind==='persist')f.hp=f.max=40;
 foes.push(f);
 if(k==='film'){f.x=xs[7];tell('隐窝菌膜遮住了路线！用中和抗体点最右列，或点同路浆细胞抛射。')}
 if(type==='flakes')addBlock(row,4);
 if(type==='lobber')specialUpdate(f,0);
 if(fixed&&fields.some(v=>!v.slow&&v.row===row&&Math.abs(v.col-col)<=1&&v.until>time))protect(f)
}
function protect(f){if(f.boost)return;f.deadline+=5;f.boost=true;effect(f.x,ys[f.row]-19,'pop','+5 秒','#44ffed')}
function shoot(f,x,y,kind){
 if(f.hp<=f.res)return false;
 const damage=kind==='trace'?(f.mark?40:20):power[kind];f.res+=damage;shots.push({f,x,y,kind,damage,sx:x,sy:y,at:time});return true
}
function place(x,y){
 if(phase!=='plan'&&phase!=='play')return;
 if(y<125&&x>1490){start();return}
 if(paused)return;
 const coin=coins.find(v=>!v.fly&&Math.hypot(v.x-x,v.y-y)<56);
 if(coin){coin.fly={x:coin.x,y:coin.y,t:time};return}
 const i=cardAt(x,y);
 if(i>=0){gear.pick=-1;focus=null;carrier=null;
  if(cd[i]>time){sel=-1;return tell(deck[i][0]+'还需 '+Math.ceil(cd[i]-time)+' 秒'+(phase==='plan'&&!series?'，开战后开始计时。':'。'))}
  sel=sel===i?-1:i;describe(i);tell(sel<0?'已取消选择。':deck[i][3]);return}
 if(nodeMode()&&sel<0&&nodeTap(x,y))return;
 const row=ys.findIndex(v=>Math.abs(y-v)<(nodeMode()||larynx?(ys[1]-ys[0])/2:68)),col=xs.findIndex(v=>Math.abs(x-v)<99);
 if(crypt&&row>=0&&gear.pick>=0)return cryptUse(row);
 if(row>=0&&x<=101){chosen=row;sel=-1;focus=null;tell("已选第 "+(row+1)+" 路");return}if(row<0||col<0)return;
 chosen=row;
 const u=units.find(v=>v.row===row&&v.col===col);
 const block=blocks.find(v=>v.row===row&&v.col===col);
 if(sel<0){
  const hint=suggestions().find(([,x,y])=>x===col&&y===row);
  if(hint)sel=hint[0]
 }
 if(sel<0){
  if(focus){
   const v=focus;focus=null;
   if(u||v.row!==row||block||v.move>time||v.mute>time||!units.includes(v))return tell('只能移动到本路空格。');
   v.col=col;v.move=time+5;effect(xs[col],ys[row],'pop','已调位');return
  }
  if(u){
   describe(u.i);
   if(u.mute>time)return tell('这个单位正在暂停。');
   if(!nearbyHelper(u,true)&&foes.some(f=>f.species==='lobber'&&f.target===u&&!f.sent)&&u.guard<=time){
    if(atp<25)return tell('保护需要 25 ATP。');atp-=25;u.guard=time+6;return tell('保护已就绪。再次点击浆细胞可抛射。')
   }
   if(u.i===14)return redeemNode(u);
   if(u.i===1)return launch(u);
   if(u.i===18)return airAction(u,true);
   if(u.i===3&&biome===4){
    if(u.move>time)return tell('调位冷却还有 '+Math.ceil(u.move-time)+' 秒。');
    focus=u;return tell('选择同路空格完成调位。')
   }
  }tell('已选第 '+(row+1)+' 路。'+(phase==='plan'?'请选择卡牌。':''));return}
 if(sel!==5&&(!picks.includes(sel)||cd[sel]>time))return;
 let delay=cooldown[sel];const cost=cardPrice(sel);if(atp<cost){tell('ATP 不足。请收集金色小球。');return}
 if(sel===5){
  if(block){blocks=blocks.filter(v=>v!==block);sel=-1;effect(xs[col],ys[row],'eat','已清理','#a8ffdf');return}
  if(!u){tell('请选择自己已部署的单位。');return}
  if(phase==='plan'&&!series){atp+=deck[u.i][1];cd[u.i]=0}
  units.splice(units.indexOf(u),1);effect(xs[col],ys[row],'eat','已吞噬','#a8ffdf');sel=-1;return
 }
 if(sel===10){
  if(!carrier){
   if(!u||[0,7,15].includes(u.i))return tell('先点一名免疫细胞。');
   carrier=u;return tell('再点一个空格完成转移。')
  }
  if(u||block)return tell('请找一个没有碎屑的空格。');
  carrier.col=col;carrier.row=row;if(nodeMode())nodeState.free=false;
  if(period[carrier.i]){carrier.due=time;links++}
  carrier=null;effect(xs[col],ys[row],'guide','已转移','#c9ff91')
 }else if(sel===12){
  const f=foes.find(v=>v.row===row&&v.col===col&&v.k==='t'&&v.hp>v.res);
  if(!f)return tell('请点一个尚未锁定的感染格。');
  if(f.boost){delay=5;link(f.x,ys[row],'NK 冷却 5 秒')}
  shoot(f,f.x,ys[row]-90,'touch');effect(f.x,ys[row],'nk')
 }else if(sel===6){
  fields.push({row,col,slow:true,until:time+8})
 }else if(sel===2){
  const f=foes.find(f=>f.k==='film'&&f.row===row&&f.hp>f.res&&Math.abs(x-f.x)<82)||foes.filter(f=>f.row===row&&f.k!=='t'&&f.hp>f.res).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0];
  if(!f||Math.abs(f.x-x)>114){tell('请点未被锁定的移动颗粒或隐窝菌膜。');return}
  shoot(f,f.x,130,'manual')
 }else if(sel===4){
  fields.push({col,row,until:time+10});foes.filter(f=>f.k==='t'&&f.row===row&&Math.abs(f.col-col)<=1).forEach(protect)
 }else{
  if(block){tell("碎屑覆盖，先用「吞噬清理」腾出位置。");return}if(u){tell('格子已占用。可先用吞噬清理腾出位置。');return}
  units.push(newUnit(sel,col,row))
 }
 applied[sel]=delay;cd[sel]=time+delay;atp-=cost;tell('已使用'+deck[sel][0]+'，消耗 '+cost+' ATP。');sel=-1
}
function makeCoin(x,y,fromSky=false){coins.push({sx:x,sy:fromSky?144:y,x,y:fromSky?144:y,ty:y,t:time,fromSky})}
function update(dt){
 if(paused||['done','lost'].includes(phase))return;
 if(phase==='plan'&&!series){fx=fx.filter(v=>(v.preview=(v.preview||0)+dt)<.78);return}
 if(phase==='pick')return;
 if(fx.some(v=>v.preview))fx=fx.filter(v=>!v.preview);
 time+=dt;
 if(phase==='play'){
  clock+=dt;
  while(next<script.length&&clock>=script[next][0]){const [,r,k,a]=script[next++];spawn(r,k,a)}
 }
 if(time>=sky){makeCoin(xs[(series*3+1)%8],ys[series%ys.length],true);sky+=nodeMode()&&stage>=15?9:stage?7:8;series++}
 blocks=blocks.filter(v=>v.end>time);fields=fields.filter(v=>time<v.until);
 updateHazards(dt);if(larynx||airDrops.length||airSweeps.length)advanceAir();if(cervix)zoneSpread();if(nodeMode())nodeAdvance();
 units=units.filter(u=>!u.breakAt||time<u.breakAt);
 for(const u of units){
  if(u.due>time||u.mute>time||!period[u.i])continue;
  const x=xs[u.col],y=ys[u.row];
  if(u.i===0){makeCoin(x,y);u.last=time;u.due=time+9;continue}
  if(u.i>=19){zoneAction(u);continue}
  if(u.i>=17){airAction(u);continue}
  if(u.i>=15){cryptAction(u,x,y);continue}
  const fold=xs[crypt?gateCols().at(-1):3];
  const near=v=>Math.abs(v.row-u.row)<=1&&Math.abs(v.col-u.col)<=1;
  const f=foes.filter(f=>{
   if(f.k==='film'||f.res>=f.hp||nodeMode()&&nodeKeeper(f)&&!f.arrival)return false;
   if(u.i===9)return f.k!=='t'&&Math.abs(f.row-u.row)<=1&&Math.abs(f.x-x)<285;
   if(u.i===8)return f.k==='t'&&f.col===u.col&&near(f);
   if(f.row!==u.row)return false;
   if(u.i===3)return f.k==='t'&&near(f);
   return f.k!=='t'&&f.x>x&&!(f.species==='lobber'&&!f.sent)&&!(biome===2&&!isReveal()&&x<fold&&f.x>fold&&!(crypt&&gear.row===u.row&&gear.until>time))
  }).sort((a,b)=>u.i===1||u.i===9?a.x-b.x:a.deadline-b.deadline)[0];
  let acted=false;
  if(u.i===9&&blocks.some(near)){
   blocks=blocks.filter(b=>!near(b));acted=true;
   if(salvage){salvage=false;makeCoin(x,y);link(x,y,'清屑补给')}
   else effect(x,y,'pop','已清理','#a2ffdf')
  }
  if(f){
   const gulp=u.i===9&&tripletCatch(f);
   acted=shoot(f,x,y,u.i===1?'bolt':'touch');
   if(gulp){while(f.res<f.hp)shoot(f,x,y,'touch');link(x,y,'整团吞噬')}
  }
  if(acted){
   const helper=nearbyHelper(u);
   if(helper)helper.last=time;
   u.last=time;u.interval=period[u.i]*(helper?2/3:1);u.due=time+u.interval
  }
 }
 for(const s of shots){
  const f=s.f;if(!f.hp){s.gone=true;continue}
  if(s.kind==='bolt'&&Math.abs(ys[f.row]-s.sy)>5){f.res-=s.damage;s.gone=true;continue}
  if(s.kind==='arc'){
   const p=clamp((time-s.at)/1.24);
   s.x=lerp(s.sx,f.x,p);s.y=lerp(s.sy,enemyY(f),p)-Math.min(178,s.sy-167)*4*p*(1-p);
   if(p<1)continue;
  }
  const dx=f.x-s.x,dy=enemyY(f)-s.y,d=Math.hypot(dx,dy),step=dt*(s.kind==='manual'?960:700);
  if(d<=step+13){
   if(s.kind==='arc'&&f.species==='fork')link(f.x,ys[f.row],'抛射截击');
   s.gone=true;f.res-=s.damage;f.hp=Math.max(0,f.hp-s.damage);if(f.k==='shell'&&!f.rushUntil)f.rushUntil=time+3;f.hit=time;if(f.k==='film'&&!f.hp)link(f.x,ys[f.row],'路线恢复');effect(f.x,ys[f.row],'hit',f.hp?'−'+s.damage:'',f.k==='t'?'#6cffda':'#ffcf46')
  }else{s.x+=dx/d*step;s.y+=dy/d*step}
 }
 for(const f of foes){
  if(!f.hp)continue;
  if(f.k!=='t'&&f.k!=='film'){
   if(f.pushTime>0){
    const step=Math.min(dt,f.pushTime),dx=f.push*step/f.pushTime;
    f.x+=dx;f.push-=dx;f.pushTime-=step;continue
   }
   if(f.held>time)continue;
   if(f.k==='strep'){moveChain(f,dt);continue}
   const speed=larynx?airSpeed(f):nodeHP[f.k]?nodeSpeed(f):specialUpdate(f,dt);
   const wall=blocking(f);
   if(wall){if(!wall.breakAt)wall.breakAt=time+4}
   else f.x-=dt*(f.k==='g'?65:85)*speed*(fieldHit(f)?1/3:1)
  }
 }
 docUpdate(dt);
 for(const f of foes){
  if(f.hp&&(f.x<92||f.k==='t'&&f.deadline<=time)){
   miss++;loss='第 '+(f.row+1)+' 路'+(f.pap?'乳头状瘤灶超时':f.k==='t'?'感染格超时':'防线被突破');effect(f.x,ys[f.row],'pop',loss,'#ff8569');f.hp=0
  }
 }
 // 菌膜没有进攻能力，漏带定点卡也可以清完其余目标过关。
 if(crypt&&next===script.length&&!hazards.length&&!foes.some(f=>f.hp&&f.k!=='film')){
  for(const f of foes)if(f.k==='film')f.hp=0
 }
 foes=foes.filter(f=>f.hp);shots=shots.filter(s=>!s.gone&&s.f.hp);
 for(const v of coins){
  let age=time-v.t;
  if(v.fly){const p=clamp((time-v.fly.t)/.48);v.x=lerp(v.fly.x,98,p);v.y=lerp(v.fly.y,64,p)-119*Math.sin(PI*p);
   if(p===1){v.gone=true;atp+=25;earned++;effect(131,96,'pop','+25')}
  }else{
   const q=clamp(age/(v.fromSky?2.5:1));v.x=v.sx+(v.fromSky?16*Math.sin(TAU*q):55*q);v.y=lerp(v.sy,v.ty,q*q)-(v.fromSky?0:77*Math.sin(PI*q)+30*q);
   if(age>8.5)v.gone=true
  }
 }
 coins=coins.filter(v=>!v.gone);fx=fx.filter(v=>time-v.t<.78);
 if(isReveal()){
  if(miss>=extra.lives)phase='lost';
  else if(!extra.left&&!foes.length)phase='done'
 }else if(miss>0)phase='lost';
 else if(phase==='play'&&next===script.length&&!foes.length&&!hazards.length&&(!nodeMode()||!nodeState.jobs.length)&&!docs.some(v=>v.state==='running'))nextWave();
 if(phase==='lost'||phase==='done'){pause(false);tell(phase==='done'?'防守成功。':loss+'，重新布阵再试。')}

}
