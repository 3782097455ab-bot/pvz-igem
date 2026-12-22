'use strict';
// 第三章独立试验。复用战斗结算，关序与推荐阵容不写入主线。
const cryptPlan=[
 ['第一道弯','第 4 列有褶皱。看箭头预判出口，点浆细胞抛射，或开探灯让直射越过弯道。',
  '单弯 2D3 6P2 10P4 14D3','两翼 1D2 5P4 9D4 13P2'],
 ['隔弯追击','上、下两路都向中间拐。先点远端的浆细胞抛射，另一边用探灯抢时间。',
  '追踪 2U4 5P3 8D2 12P1 16U5','汇入中路 1D2 4U4 7G3 11P5 15U4'],
 ['弯口布网','新伙伴黏液网可拦本路与邻路。第 4 列铺 IgA 能封住岔口，巨噬细胞守住出口。',
  '先封上路 1D2 4D2 7G2 11P4 14U5','再封下路 1U5 4G4 8U5 11D1 14D2 17P3'],
 ['绕路再回','先看第 2 路。金色第 6 列转到第 4 路，青色第 4 列回到第 2 路。球囊可推回目标。',
  '首次折返 2X2 5U4 7G3 10P3 14X2','错开两侧 1U5 4D1 8P3 10G4 14U4','回流 1X2 3X4 5G3 8P3 11U5 14D2'],
 ['菌链挤过弯口','菌链到金色岔口蓄力，撞倒一名伙伴后会再次蓄力。用网或 IgA 打断，趁机消灭它。',
  '弯前 1B4 4H3 6X2 9G4 12D2','弯后 1D1 3H2 6B2 8U5 12H4 16P3','两处预警 1U4 3H3 6G1 9X2 11H1 14B5 18P3'],
 ['迎击菌链','中性粒细胞能挡一次菌链冲撞。看它身旁的小盾，趁菌链再次蓄力时近身迎击。',
  '迎击 1B2 3U5 6G4 9P3 12U5 15D3','向上汇合 1U3 4D1 6B2 8G2 12U3 14D1 16H2','分流 1X1 3U3 5X3 8B2 11U5 14H4 17D2'],
 ['褶皱红格','红条交给驻留 T 或效应 T。探灯、球囊和 IgA 都不能处理固定感染格。',
  '中线 2D2 4T3 6P3 9X4 12B3 16D2','两翼 1U5 3T2 6B4 8X2 10T4 13P3 16U4','弯口守卫 1X3 4T4 6B2 9D2 12U3 15T2 18H3'],
 ['隐窝藏踪','最右列的隐窝菌膜会遮住路线。用中和抗体点掉它，或点击同路浆细胞抛射。换波时留意岔口变位。',
  '交叉 1M1 2U3 4X3 6T3 8B2 11U4 13D2 16P4','反向 1X2 3U3 4M5 5H4 7D3 10T4 12U4 14B4 17U5','错峰 1X4 3D3 4M2 5T2 7B2 9U3 11H4 13D2 16T4 19D1'],
 ['隐窝保卫战','两道岔口在波间变位。留意青色回程和红格，球囊推远菌链也不会重置岔口。',
  '回旋 1X2 2M5 3U4 5T2 7B3 9H4 11D2 15P2 18T4','双弯 1X5 3D3 4M1 5T4 7G4 9U3 11D1 14T2 15H4 17P2 20U4','五路合围 1U3 3X2 4M4 5T3 7B2 9H4 11X4 13D3 15P5 17T4 19D1 21U5 24P2']
].map(([title,tip,...waves],i)=>{
 const rounds=waves.map(line=>{
  const [name,...entries]=line.split(' ');
  return [name,entries.map(str=>{
   const [,s,key,num]=str.match(/^(\d+)([UDPGTHXBM])(\d)$/),r=num-1;
   if(key==='M')return [+s,r,'film',7];
   if(key==='B')return [+s,r,'strep'];
   if(key==='X')return [+s,r,'special',r+(r<3?2:-2)];
   if(key==='U'||key==='D')return [+s,r,'special',r+(key==='U'?-1:1)];
   if(key==='T'||key==='H')return [+s,r,key==='T'?'t':'rupture',3];
   return [+s,r,key==='G'?'g':'p']
  })]
 });
 finale(rounds,5);
 const ids=i<2?[0,1,2,7,9,10,11]:i<5?[0,9,1,6,2,7,15]:i===5?[0,9,1,6,2,15,16]:[0,1,8,9,i>=7?2:6,15,16];
 const spots=i<2?[[0,0,0],[1,1,2],[9,3,2]]:i===2?[[0,0,0],[9,3,2],[15,4,1]]:i===5?[[0,0,0],[16,4,1],[9,3,2]]:i<6?[[0,0,0],[9,3,2],[1,1,1]]:[[0,0,0],[8,3,2],[16,4,i===7?1:2]];
 return {title,tip,rounds,ids,spots,atp:i<6?175:i>=7?225:200,n:i+1}
});
const cryptBase=[waves[2],tactics[2],openings[2]];
function closeCrypt(){
 if(crypt){[waves[2],tactics[2],openings[2]]=cryptBase;crypt=null}
}
function cryptMenu(){
 closeCrypt();go('crypt')
}
function enterCrypt(n){
 closeCrypt();switchLanes();stage=0;biome=2;nodePractice=false;
 crypt=cryptPlan[n-1];waves[2]=crypt.rounds;tactics[2]=[['推荐阵容',crypt.ids,crypt.tip]];openings[2]=[crypt.spots];openPicker()
}
function cryptLevels(){
 bg('m3');shade(.5);plate(104,52,1464,828);
 button(1321,90,195,64,'主菜单',()=>go('home'),'cream',25);
 button(154,90,208,64,'第四章',voiceMenu,'teal',26);
 txt(c,'第三章试验场   ·   腭扁桃体隐窝',836,122,43,'#ffe4a6');
 line('前三关守单岔口，3-4 起金色岔口绕行、青色岔口返回原路。',836,194,26,1350,'#c3fff3');
 cryptPlan.forEach(({n,title,rounds},j)=>{
  const x=163+j%3*457,y=252+Math.floor(j/3)*137;
  button(x,y,427,78,'3-'+n+'   '+title,()=>enterCrypt(n),n===1||n===4?'gold':'teal',29);
  line(rounds.length+' 波   ·   '+(['隐窝探灯','抛射追踪','新卡 · 黏液网','双岔口与球囊','A 群链球菌','新卡 · 中性粒细胞','红格与折返','隐窝菌膜','双岔口变位'][j]),x+214,y+105,22,407,'#fff0cb')
 });
 for(let j=0;j<2;j++){
  const x=162+j*690;panel(c,x,675,659,109,22,'#0b3246','#45888b',3);
  cryptIcon(j,x+62,730,85);line(toolBook[3+j][0]+'   ·   '+(j?'25 ATP，冷却 20 秒':'免费，冷却 16 秒'),x+124,708,25,512,'#ffda82','left');
  line(j?'将一路移动目标推回约一格，保留换路记录。':'照亮一路 7 秒，让直射穿过弯口。',x+124,751,22,520,'#d0fff7','left')
 }
 button(172,802,268,54,'第二章',nodeSelect,'cream',23);
 line('独立试玩  ·  不写主线进度',740,832,24,560,'#bde8e6');
 button(1069,799,435,59,'3-10   隐窝翻翻乐',()=>openFinal(3),'gold',27)
}
toolBook.push(['隐窝探灯','第三章试验场 3-1 起可用。开战后点探灯，再点一路，让本路直射越过第 4 列褶皱，持续 7 秒。免费，冷却 16 秒。'],['回流球囊','第三章试验场 3-4 起可用。点球囊再点一路，花 25 ATP 将本路移动敌人推回约一格。不会重复拐弯，对固定目标无效。冷却 20 秒。']);
function cryptIcon(i,x,y,w){
 c.save();c.translate(x,y);c.scale(w/104,w/104);c.rotate(-.57);
 if(i===0){
  panel(c,-39,-15,51,30,10,'#11b6bc','#123849',5);
  panel(c,-5,-23,31,46,10,'#fcac3d','#592b44',5);
  oval(c,25,0,12,21,'#54213c');oval(c,25,0,8,16,'#fff8b3');
  panel(c,-32,-9,20,6,3,'#bcfff3','',0)
 }else{
  panel(c,-1,-9,52,18,6,'#fff2bc','#52263c',4);
  oval(c,-14,0,33,29,'#542443');oval(c,-14,0,28,24,'#ee5791');oval(c,-21,-9,11,6,'#ffb3c7');
  panel(c,30,-12,12,24,5,'#20cad3','#253552',3)
 }
 c.restore()
}
function cryptUse(row){
 const a=gear.pick;gear.pick=-1;
 if(a<0||a>1||a===1&&crypt.n<4||phase!=='play'||paused||gear.ready[a]>time)return;
 if(a===1){
  if(atp<25)return tell('球囊需要 25 ATP。');
  const moved=foes.filter(f=>f.row===row&&f.k!=='t'&&f.k!=='film'&&f.x<1575);
  if(!moved.length)return tell('本路没有可推回的移动目标。');
  atp-=25;
  for(const f of moved){f.push=Math.min(1575-f.x,210);f.pushTime=.32;if(f.k==='strep'&&f.wind!=null)windChain(f)}
  gear.ready[1]=time+20;effect(xs[3],ys[row],'pop','回流','#fcffb4')
 }else{
  gear.row=row;gear.until=time+7;gear.ready[0]=time+16
 }
 gear.used[a]++
}
function cryptField(){
 if(gear.until>time){
  const y=ys[gear.row];panel(c,105,y-54,1548,108,24,'#fff1454a','#ffe571',4);
  txt(c,'照明 '+Math.ceil(gear.until-time)+'s',516,y+36,20,'#fff8ab',5)
 }
 if(gear.pick>=0)for(const y of ys)panel(c,113,y-55,1535,110,25,'#6efff31c','#a2fff0',3);
 drawCryptGates();
 if(phase!=='play'||paused)return;
 for(let j=0;j<(crypt.n>=4?2:1);j++){
  const x=193+258*j,d=gear.ready[j]-time;
  button(x,142,245,43,d>0?Math.ceil(d)+' 秒':j?'球囊  25 ATP':'探灯  免费',()=>{
   if(d>0)return tell('工具冷却中。');
   if(j&&atp<25)return tell('球囊需要 25 ATP。');
   sel=-1;carrier=null;gear.pick=gear.pick===j?-1:j;
   tell(gear.pick<0?'已取消。':j?'点一路，把移动敌人推回约一格。':'点一路，直射可穿过褶皱 7 秒。')
  },d>0?'navy':gear.pick===j?'gold':'cream',21);
  cryptIcon(j,x+29,164,43)
 }
}
const cryptRoster=[0,1,9,2,6,15,16,7,8,3,10,11,4,12];
deck.push(
 ['黏液网',50,-4,'放在弯道旁。每 9 秒拦住经过本列的一个移动目标，覆盖本路及相邻路，定住 3 秒，还能打断菌链蓄力。'],
 ['中性粒细胞',75,-5,'每 5 秒近身群攻一次，同路前后一格内打 20 点，对菌链打 40 点。每名可抵挡一次菌链冲撞，挡住后小盾消失。']
);
roles.push('跨路定身','群攻 / 挡撞一次');cooldown.push(12,14);period.push(9,5);
life.film=20;shortNames.film='菌膜';
threats.film=['隐窝菌膜','在最右列探头，遮住全场岔路颗粒的路线提示，走向不变。用中和抗体点它或点同路浆细胞抛射，一击清除。'];
life.strep=40;shortNames.strep='菌链';
threats.strep=['A 群链球菌','40 点耐久。在金色岔口蓄力 1.6 秒，撞掉首名伙伴，再蓄力 2 秒。中性粒细胞可挡一次，网或 IgA 可打断。'];
threats.fork[1]='单岔口在第 4 列换路。双岔口先在金色入口绕行，再沿青色出口回到原路。IgA 封住入口可阻止绕行，抛射会追踪。';
function gateCols(n=crypt?.n??6,w=wave){
 if(n<4)return [3];
 if(n===8)return [[5,3],[6,3],[4,3]][w];
 if(n===9)return [[5,3],[6,4],[5,2]][w];
 return [5,3]
}
function takeFork(f){
 const gates=gateCols();
 if(f.bound||f.leg>=gates.length||f.x>xs[gates[f.leg]])return;
 if(!f.leg&&fieldHit(f)){f.bound=true;link(f.x,ys[f.row],'封住岔口');return}
 f.old=f.row;f.row=f.turn;f.switched=time;f.leg++;
 f.turn=f.origin;
 if(!routesHidden())effect(f.x,ys[f.row],'pop',f.leg===2?'回到原路':'换路')
}
function routesHidden(){return (crypt||page==='king')&&foes.some(f=>f.k==='film'&&f.hp>0)}
function forkTag(f){
 if(routesHidden())return '';
 if(f.bound)return '原路前进';
 if(isReveal())return revealTag(f);
 if(!crypt&&page!=='king')return f.switched?'已换路':'转至 '+(f.turn+1)+' 路';
 if(f.leg===gateCols().length)return f.leg===2?'已回原路':'已换路';
 return (f.leg?'回 ':'转 ')+(f.turn+1)+' 路'
}
function windChain(f,secs=1.6){
 f.wind=time;f.windDuration=secs;f.remaining=secs;f.ramming=false
}
function moveChain(f,dt){
 if(f.wind==null){
  const gate=xs[gateCols()[0]];
  const wall=blocking(f);
  if(page!=='king'&&wall&&f.x>gate+66){if(!wall.breakAt)wall.breakAt=time+4;return}
  f.x=Math.max(gate,f.x-dt*85*.94*(fieldHit(f)?1/3:1));
  if(f.x<=gate)windChain(f);
  return
 }
 if(fieldHit(f)){
  if(!f.slowed){windChain(f);link(f.x,ys[f.row],'冲撞中断')}
  f.slowed=true;return
 }
 f.slowed=false;
 if(!f.ramming){
  f.remaining=Math.max(0,f.remaining-dt);
  if(f.remaining>0)return;
  f.ramming=true
 }
 // 按本帧扫过的区间找最近的占格单位，避免高速冲刺越过目标。
 const left=f.x-300*dt;
 const victim=units.filter(u=>u.row===f.row&&xs[u.col]<=f.x+40&&xs[u.col]>=left-62).sort((a,b)=>b.col-a.col)[0];
 if(!victim){f.x=left;return}
 f.x=Math.min(f.x,xs[victim.col]+62);
 // 无论小盾是否完好，菌链每撞一次都要在原地重新蓄力。
 windChain(f,2);
 if(victim.canBrace){
  victim.canBrace=false;
  effect(xs[victim.col],ys[f.row],'hit','挡住冲撞！','#93ffed');
  return
 }
 units.splice(units.indexOf(victim),1);
 if(carrier===victim){carrier=null;sel=-1}
 if(focus===victim)focus=null;
 effect(xs[victim.col],ys[f.row],'hit',victim.i===7?'屏障挡下':'冲撞移除','#ffbb82');
}
function cryptAction(u,x,y){
 const net=u.i===15;
 const near=foes.filter(f=>f.k!=='film'&&f.k!=='t'&&f.hp>f.res&&Math.abs(f.x-x)<(net?104:202)&&
  (net?Math.abs(f.row-u.row)<=1&&!(f.held>time):f.row===u.row)).sort((a,b)=>a.x-b.x);
 if(!near.length)return;
 if(net){
  const f=near[0];f.held=time+3;
  if(f.k==='strep'&&f.wind!=null)windChain(f);
  effect(f.x,ys[f.row],'pop','网住 3 秒','#8affea')
 }else{
  for(const f of near){
   shoot(f,x,y,'touch');
   if(f.k==='strep')shoot(f,x,y,'touch')
  }
  u.face=near[0].x<x?-1:1
 }
 u.last=time;u.interval=period[u.i]*(nearbyHelper(u)?2/3:1);u.due=time+u.interval
}
// 试验场原创矢量角色与工具。动作由战斗时间或图鉴时钟驱动。
function cryptPortrait(id,x,y,w,t,age=10,face=1){
 const hit=age<.7?Math.sin(age*PI/.7):0;
 c.save();c.translate(x,y+Math.sin(t*4)*w*.023);c.scale(w/120,w/120);
 c.lineCap='round';c.lineJoin='round';
 const bead=(x,y,r,dark,mid,light)=>{
  oval(c,x,y,r+2,r+2,dark);oval(c,x,y,r,r,mid);oval(c,x,y-r*.14,r*.93,r*.82,light);
  oval(c,x-r*.38,y-r*.56,r*.24,r*.12,'#ffffffc7')
 };
 function eyes(x,y,angry=false){
  for(const dir of [-1,1]){
   const xx=x+dir*11;
   oval(c,xx+dir*5,y+7,4,2.6,'#fe83a0');
   oval(c,xx,y,3.3,Math.cos(3*t)>.984&&t>0?1:5,'#2e1740');
   oval(c,xx+1,y-2,1.2,1.2,'white');
   if(angry){c.beginPath();c.moveTo(xx-dir*5,y-3);c.lineTo(xx+dir*5,y-9);c.lineWidth=3;c.strokeStyle='#2e1740';c.stroke()}
  }
  c.beginPath();c.moveTo(x-4,y+6);c.quadraticCurveTo(x,y+(angry?1:14),x+4,y+6);c.strokeStyle='#371f50';c.lineWidth=2.6;c.stroke()
 }
 if(id===15){
  c.scale(1+hit*.17,1-hit*.14);
  for(let j=0;j<6;j++){
   const a=j*PI/3+t*.31,r=44+Math.sin(t*3+j)*4;
   c.save();c.rotate(a);
   for(const color of ['#155372','#49e2cd','#d3fffa']){
    c.beginPath();c.moveTo(14,0);c.lineTo(r,0);c.quadraticCurveTo(21,13,22,38);
    c.lineWidth=color==='#155372'?8:color==='#49e2cd'?5:1.6;c.strokeStyle=color;c.stroke()
   }
   bead(r,0,7,'#14506b','#0d97c0','#84ffee');c.restore()
  }
  bead(0,0,27,'#154868','#039dba','#83fae4');eyes(0,0)
 }else if(id===16){
  c.translate(hit*16*face,0);c.rotate(.06*Math.sin(t*5));
  for(let j=0;j<8;j++){
   const a=j*PI/4,r=36+4*Math.sin(t*4+j);
   bead(Math.cos(a)*r,Math.sin(a)*r,10,'#342564','#847ed4','#d9eaff')
  }
  bead(0,0,41,'#372060','#8b9ee0','#dfedff');
  for(const [dx,dy] of [[-19,-12],[-3,-23],[15,-18]])bead(dx,dy,10,'#643075','#793ba0','#b978d4');
  for(let j=0;j<9;j++)oval(c,Math.sin(j*5)*31,Math.cos(j*5)*30,2,2,'#9583dc');
  for(const dir of [-1,1])bead(dir*35+face*hit*9,16-hit*6,10,'#342564','#8d88db','#f1f6ff');
  eyes(4+hit*5,7,true)
 }else{
  const squeeze=age<1.6?age/1.6:age<2.4?-.28:0;
  for(let j=4;j>=1;j--){
   const a=t*6-j*.87;
   bead(-25+j*16*(1-.36*squeeze),10*Math.sin(a)-j*3,13,'#611944','#ad174f','#ff6579')
  }
  bead(-26,6,25,'#591739','#bb204e','#ff7e76');eyes(-30,7,true)
 }
 c.restore()
}
function drawTether(f,y){
 const x=f.x;
 for(let j=0;j<3;j++)ring(c,x,y,38+j*6,'#33ffcfaa',3);
 txt(c,'定身 '+Math.ceil(f.held-time)+'s',x,y+34,18,'#affff5',4)
}
function toolMotion(id,x,y,w,motion){
 if(!motion){
  if(id===2)pic(c,'atp',x,y,w*.64);
  else cryptIcon(id-3,x,y,w);
  return
 }
 const t=animTime-entered;
 c.save();c.translate(x,y+7*Math.sin(t*3));c.lineCap='round';
 if(id===2){
  c.rotate(.4*Math.sin(3*t)+TAU*t/5);
  for(let j=0;j<3;j++){
   c.rotate(TAU/3);
   ring(c,111,0,5+2*Math.sin(4*t),'#fffa86',4);
   oval(c,106,21,3,3,'#fff')
  }
  c.shadowBlur=18+9*Math.cos(4*t);c.shadowColor='#ffb82b';
  pic(c,'atp',0,0,187+8*Math.sin(t*4))
 }else if(id===3){
  c.translate(-77,8);c.rotate(.56+.3*Math.sin(t*2));
  const beam=c.createLinearGradient(40,0,365,0);
  beam.addColorStop(0,'#fffde6');beam.addColorStop(.45,'#fff97cb5');beam.addColorStop(1,'#fff68000');
  c.fillStyle=beam;c.beginPath();c.moveTo(50,-21);c.lineTo(370,-103);c.lineTo(370,103);c.lineTo(50,21);c.fill();
  cryptIcon(0,0,0,213);
  for(let j=0;j<7;j++)oval(c,90+(t*81+35*j)%215,Math.sin(j*41)*34,4,4,'#fffce2')
 }else{
  const p=t%1.65/1.65,s=Math.sin(PI*p)**6;
  c.translate(-68-s*12,0);c.rotate(.55);
  c.save();c.scale(1+.08*s,1-.29*s);cryptIcon(1,0,0,208);c.restore();
  for(let j=0;j<3;j++){
   const u=clamp((p-.36-j*.085)*2.5);
   c.globalAlpha=Math.sin(u*PI);c.beginPath();c.arc(83+u*150,0,20+u*67,-1.03,1.03);
   c.strokeStyle='#124760';c.lineWidth=13;c.stroke();c.lineWidth=7;c.strokeStyle='#8dfff8';c.stroke()
  }
 }
 c.restore()
}
function drawCryptGates(labels=true){
 const gates=gateCols();
 for(const [leg,col] of gates.entries()){
  const x=xs[col],color=leg?'#67fff1':'#ffda54',dark=leg?'#034d60':'#792841';
  panel(c,x-55,193,110,659,46,leg?'#1c969044':'#feab2540',dark,4);
  for(const y of ys){
   oval(c,x,y,46,46,dark);oval(c,x,y,42,42,color);oval(c,x,y,35,35,dark);
   for(let j=0;j<3;j++){
    c.beginPath();const a=j*TAU/3+(leg?-time:time);c.arc(x,y,29,a,a+1.23);
    c.strokeStyle=color;c.lineWidth=4;c.stroke()
   }
   txt(c,leg?'回':'转',x,y,29,color)
  }
  if(!labels)continue;
  const xx=leg?813:gates.length===1?836:1070;
  panel(c,xx-92,141,184,44,19,dark,color,3);
  txt(c,'第 '+(col+1)+' 列 · '+(leg?'回原路':'换路'),xx,163,21,color)
 }
 if(routesHidden())return;
 const arrows=new Set();
 for(const f of foes){
  if(f.species!=='fork'||f.bound||f.leg>=gates.length||arrows.has(f.leg+'-'+f.row))continue;
  arrows.add(f.leg+'-'+f.row);
  const x=xs[gates[f.leg]],y=ys[f.row],ty=ys[f.turn],color=f.leg?'#67fff1':'#ffe46a';
  c.save();c.lineJoin='round';c.lineCap='round';
  c.beginPath();c.moveTo(x+92,y);c.bezierCurveTo(x-45,y,x+42,ty,x-92,ty);
  c.strokeStyle='#482145';c.lineWidth=13;c.stroke();c.strokeStyle=color;c.lineWidth=7;c.stroke();
  c.beginPath();c.moveTo(x-120,ty);c.lineTo(x-89,ty-17);c.lineTo(x-89,ty+17);c.closePath();
  c.lineWidth=4;c.strokeStyle='#492043';c.fillStyle=color;c.stroke();c.fill();c.restore()
 }
}
function showChain(f,y){
 const held=f.held>time;
 const phase=f.wind==null||held||f.slowed?10:f.ramming?1.8:1.6*(1-f.remaining/f.windDuration);
 if(f.ramming){
  for(let j=0;j<3;j++)panel(c,f.x+26,y-22+17*j,45+21*Math.sin(time*25+j),5,2,'#fffb9a','',0)
 }
 cryptPortrait('strep',f.x,y,130,time,phase);
 if(f.wind==null||held)return;
 const text=f.slowed?'黏附中':f.ramming?'冲撞！':'蓄力 '+(Math.ceil(f.remaining*10)/10).toFixed(1)+'s';
 panel(c,f.x-59,y-65,118,30,14,f.ramming?'#b41b26':'#5a183c','#fff5c7',2);
 txt(c,text,f.x,y-50,19,'#fff1a3');
 if(!f.ramming&&!f.slowed){
  panel(c,f.x-50,y+39,100,10,5,'#571731','',0);
  panel(c,f.x-49,y+40,98*(1-f.remaining/f.windDuration),8,4,'#ffe157','',0)
 }
}
// 由半透明基质、嵌入其中的微小菌落和窥视的双眼组成。
function filmArt(x,y,w,t){
 c.save();c.translate(x,y);c.scale(w/140,w/140);c.lineJoin='round';c.lineCap='round';
 const bob=3*Math.sin(t*4);
 oval(c,2,43,58,9,'#3e19474d');
 c.beginPath();c.moveTo(-58,33);
 c.bezierCurveTo(-66,9,-44,8,-47,-10);
 c.bezierCurveTo(-47,-45,-14,-49+bob,1,-39+bob);
 c.bezierCurveTo(26,-52+bob,44,-33,43,-12);
 c.bezierCurveTo(43,8,66,10,59,32);
 c.bezierCurveTo(56,49,38,40,23,44);
 c.bezierCurveTo(-5,54,-26,35,-41,42);c.closePath();
 c.fillStyle=grad(-45,92,'#9dffd7','#32c8b3','#196773');c.fill();
 c.lineWidth=4;c.strokeStyle='#17344a';c.stroke();
 for(const [j,[a,b,r]] of [[-40,25,10],[-22,31,6],[5,32,9],[25,30,7],[44,21,9],[-23,-27,8],[14,-30,6]].entries()){
  const h=b+2*Math.sin(t*3+j);
  oval(c,a,h,r,r,'#176970');oval(c,a,h,r-2,r-2,j%2?'#ffc55d':'#d2ec6d');oval(c,a-2,h-2,2,2,'#fffbe2')
 }
 c.save();c.translate(-4,bob);panel(c,-37,-17,74,34,16,'#152842','#126875',3);
 for(const dir of [-1,1]){
  const ex=dir*16,ey=Math.cos(t*3)>.98&&t>0?1.4:11;
  oval(c,ex,0,12,ey,'#fff7cc');
  if(ey>2){
   oval(c,ex-4+3*Math.sin(t*2),0,5,8,'#13324d');
   oval(c,ex-6+3*Math.sin(t*2),-4,2,2,'white')
  }
  c.beginPath();c.moveTo(ex-dir*9,-7);c.lineTo(ex+dir*9,-15);c.lineWidth=4;c.strokeStyle='#152842';c.stroke()
 }
 c.restore();
 c.beginPath();c.moveTo(-40,-15);c.quadraticCurveTo(-39,-30,-25,-34+bob);c.lineWidth=5;c.strokeStyle='#effff2';c.stroke();
 for(let i=0;i<3;i++){
  const p=(t*.7+i*.33)%1;c.globalAlpha=1-p;
  oval(c,40+i*6+Math.sin(t*4+i)*3,-9-p*46,4+2*p,4+2*p,'#baffe8')
 }
 c.restore()
}
function drawFilm(f){
 const y=ys[f.row],p=clamp((time-f.born)/.55);
 c.save();
 c.beginPath();c.rect(1460,y-66,204,132);c.clip();
 oval(c,1626,y+6,37,42,'#143d4d');oval(c,1625,y+6,32,37,'#41aa9f');
 oval(c,1623,y+6,28,32,'#11354c');
 for(let j=0;j<3;j++)oval(c,1591+j*10,y+12+5*Math.sin(time*3+j),17-j*2,23-j*3,'#44cbbb');
 filmArt(f.x+87*(1-p),y+8,124,time);
 if(sel===2)ring(c,f.x,y,59,'#ffe27a',4);
 panel(c,f.x-76,y-66,152,31,13,'#103f48','#adffe3',2);
 txt(c,sel===2?'点此清除':'隐窝菌膜',f.x,y-50,19,'#caffea');
 c.restore()
}
