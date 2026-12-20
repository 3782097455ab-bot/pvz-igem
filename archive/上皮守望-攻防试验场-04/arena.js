'use strict';
const world=$('#world'),c=world.getContext('2d');
const xs=[202,398,594,780,970,1160,1350,1550],ys=[254,389,522,656,792];
const deck=[
 ['线粒体',50,12,'占一格，每 9 秒弹出 25 ATP。点金色小球才能入账。靠后放，把前排留给免疫细胞。'],
 ['浆细胞',75,9,'每 3 秒向同路右侧最近的颗粒发射一枚抗体。没有目标就等候，不会打到感染格。'],
 ['中和抗体',25,0,'点选一团紫色颗粒，立即从上方投下一枚抗体。可以救已经绕过浆细胞的漏网颗粒。'],
 ['效应 T',50,1,'攻击本格或左右相邻的红杠感染细胞。伸手接触目标后，冷却 5 秒。'],
 ['干扰素',25,7,'点一个格子，覆盖同路相连的 3 格。范围内当前红杠和 10 秒内新增的红杠各多 5 秒，不能叠加。'],
 ['撤回',0,-1,'点已部署的常驻单位腾出位置。首次送入目标或开战前全额返还，此后不返还。再次点工具取消。']
];
// [appearance time, lane (0-based), type, column for fixed targets]
const script=[[1,2,'p'],[7,2,'g'],[12,1,'t',4],[18,3,'p'],[21,2,'d'],[26,3,'t',4],[29,1,'g'],[32,1,'t',5],[34,0,'p'],[38,4,'d'],[42,3,'g'],[46,2,'f'],[48,1,'p'],[48,4,'t',4],[50,3,'d'],[52,2,'g']];
let time,units,foes,shots,coins,delays,fx,fields,atp,miss,sel,chosen,clock,next,phase,paused,sky,info,until,series,earned,previous=0,readyState=false;
function tell(s){info=s;until=time+3.4;$('#line').textContent=s}
function pause(v){paused=v;$('#start').textContent=phase==='done'||phase==='lost'?'再试一次':v?'继续':phase==='play'?'暂停':'开始挑战'}
function reset(){
 time=0;units=[];foes=[];shots=[];coins=[];delays=[];fields=[];fx=[];atp=225;miss=0;sel=1;chosen=2;next=0;series=0;sky=6;clock=0;earned=0;phase='plan';modeStart=0;cards.forEach(card=>card.start=-50);pause(false);describe(sel);
 tell('已选浆细胞。试试放在第三路第二格，再点「开始挑战」。')
}
function describe(i){if(i<0)return;$('#who').textContent=deck[i][0];$('#desc').textContent=deck[i][3]}
function start(){
 if(phase==='done'||phase==='lost'){reset();return}
 if(phase==='plan'){phase='play';clock=0;pause(false);tell('第三路先来一颗，接着是三颗。留意右边的预告。')}else pause(!paused)
}
function point(e){
 const r=world.getBoundingClientRect(),s=Math.min(r.width/1672,r.height/941);
 return [(e.clientX-r.left-r.width/2)/s+836,(e.clientY-r.top-r.height/2)/s+470.5]
}
const left=i=>240+i*205;
function cardAt(x,y){return y<=126&&y>=0?deck.findIndex((_,i)=>x>=left(i)&&x<left(i)+196):-1}
function effect(x,y,kind,msg='',color='#ffd85a'){fx.push({x,y,kind,msg,color,t:time})}
function spawn(row,k,col=4){
 if(k==='d'){delays.push({row,t:time+1.5});k='p'}
 const fixed=k==='t';
 if(fixed&&foes.some(f=>f.row===row&&f.col===col&&f.k==='t'))return;
 const f={k,row,col,x:fixed?xs[col]:1580,born:time,hp:k==='g'?3:1,res:0,deadline:time+12,hit:-10};
 foes.push(f);
 if(fixed&&fields.some(v=>v.row===row&&Math.abs(v.col-col)<=1&&v.until>time))protect(f)
}
function protect(f){if(f.boost)return;f.deadline+=5;f.boost=true;effect(f.x,ys[f.row]-19,'pop','+5 秒','#44ffed')}
function shoot(f,x,y,kind){
 if(f.hp<=f.res)return false;
 f.res++;shots.push({f,x,y,kind});return true
}
function place(x,y){
 if(phase==='done'||phase==='lost'){start();return}
 if(y<125&&x>1490){start();return}
 if(paused)return;
 const coin=coins.find(v=>!v.fly&&Math.hypot(v.x-x,v.y-y)<56);
 if(coin){coin.fly={x:coin.x,y:coin.y,t:time};return}
 const i=cardAt(x,y);
 if(i>=0){sel=sel===i?-1:i;describe(i);tell(sel<0?'已取消选择。':deck[i][3]);return}
 const row=ys.findIndex(v=>Math.abs(y-v)<68),col=xs.findIndex(v=>Math.abs(x-v)<99);
 if(row<0||col<0)return;
 chosen=row;
 const u=units.find(v=>v.row===row&&v.col===col);
 if(sel<0){if(u)describe(u.i);tell('已选第 '+(row+1)+' 路。点下方按钮可以送入目标。');return}
 const cost=deck[sel][1];if(atp<cost){tell('ATP 不足。请收集金色小球。');return}
 if(sel===5){
  if(!u){tell('请选择自己已部署的单位。');return}
  if(phase==='plan'&&!series)atp+=deck[u.i][1];units.splice(units.indexOf(u),1);effect(xs[col],ys[row],'pop','已撤回');sel=-1;return
 }
 if(sel===2){
  const f=foes.filter(f=>f.row===row&&f.k!=='t'&&f.hp>f.res).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0];
  if(!f||Math.abs(f.x-x)>114){tell('请直接点尚未被锁定的紫色颗粒。');return}
  shoot(f,f.x,130,'manual')
 }else if(sel===4){
  fields.push({col,row,until:time+10});foes.filter(f=>f.k==='t'&&f.row===row&&Math.abs(f.col-col)<=1).forEach(protect)
 }else{
  if(u){tell('格子已占用。可先用撤回工具腾出位置。');return}
  units.push({i:sel,row,col,at:time,last:-10,due:time+(sel===0?9:.15)})
 }
 atp-=cost;tell('已使用'+deck[sel][0]+'，消耗 '+cost+' ATP。');sel=-1
}
function makeCoin(x,y,fromSky=false){coins.push({sx:x,sy:fromSky?144:y,x,y:fromSky?144:y,ty:y,t:time,fromSky})}
function update(dt){
 if(paused||['done','lost'].includes(phase))return;
 if(phase==='plan'&&!series)return;
 time+=dt;
 if(phase==='play'){
  clock+=dt;
  while(next<script.length&&clock>=script[next][0]){const [,r,k,a]=script[next++];spawn(r,k,a)}
 }
 if(time>=sky){makeCoin(xs[(series*3+1)%8],ys[series%5],true);sky+=10;series++}
 for(const v of delays)if(time>=v.t)spawn(v.row,'p');
 delays=delays.filter(v=>time<v.t);fields=fields.filter(v=>time<v.until);
 for(const u of units){
  if(u.due>time)continue;
  const x=xs[u.col],y=ys[u.row];
  if(u.i===0){makeCoin(x,y);u.last=time;u.due=time+9;continue}
  const f=foes.filter(f=>f.row===u.row&&f.res<f.hp&&(u.i===1?f.k!=='t'&&f.x>x:f.k==='t'&&Math.abs(f.col-u.col)<=1)).sort((a,b)=>u.i===1?a.x-b.x:a.deadline-b.deadline)[0];
  if(f&&shoot(f,x,y,u.i===1?'bolt':'touch')){u.last=time;u.due=time+(u.i===1?3:5)}
 }
 for(const s of shots){
  const f=s.f;if(!f.hp){s.gone=true;continue}
  const dx=f.x-s.x,dy=ys[f.row]-s.y,d=Math.hypot(dx,dy),step=dt*(s.kind==='manual'?960:700);
  if(d<=step+13){
   s.gone=true;f.res--;f.hp--;f.hit=time;effect(f.x,ys[f.row],'hit',f.hp?'剩 '+f.hp+' 枚':'',f.k==='t'?'#6cffda':'#ffcf46')
  }else{s.x+=dx/d*step;s.y+=dy/d*step}
 }
 for(const f of foes){
  if(!f.hp)continue;
  if(f.k!=='t')f.x-=dt*(f.k==='g'?65:85);
  if(f.x<92||f.k==='t'&&f.deadline<=time){miss++;effect(f.x,ys[f.row],'pop',f.k==='t'?'超时':'突破','#ff8569');f.hp=0}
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
 if(phase==='play'&&miss>=3)phase='lost';
 else if(phase==='play'&&next===script.length&&!delays.length&&!foes.length)phase='done';
 if(phase==='lost'||phase==='done'){pause(false);tell(phase==='done'?'防守成功。':'有三处失守，重新布阵再试。')}
 if(time>until)$('#line').textContent='当前第 '+(chosen+1)+' 路　·　'+(sel<0?'请选择一张卡或点选路线。':deck[sel][3])
}

