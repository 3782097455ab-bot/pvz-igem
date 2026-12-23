'use strict';
// 两个特别关共享暂停与结算。主线进度只在正式完成 2-10 时推进。
let extra;
const isReveal=()=>page==='finale'&&extra.n===3;
const cargo=[
 ['grain','颗粒抗原',9,'吞噬','#ffe277'],
 ['relay','待呈递信号',13,'呈递','#d9bcff'],
 ['complex','免疫复合物',14,'留存','#ffb2df']
];
const relayOrder=[0,1,2,0,1],relayQuota=4,relayPeriod=7,travel=2.4;
const relayTotal=relayQuota*relayOrder.length;
// 每行是从右侧入口到左侧终点的映射。相邻两轮分别改动 3、4、5、4、5、5、5、5 路。
const relayRoutes=[
 [0,1,2,3,4],
 [1,2,0,3,4],
 [1,3,2,4,0],
 [2,4,1,0,3],
 [0,4,3,1,2],
 [1,3,4,2,0],
 [2,4,3,0,1],
 [3,2,1,4,0],
 [4,0,3,2,1]
].map(weaveChannels);
const relayLimit=relayRoutes.length*relayPeriod;
const rewards=[1,9,16,15,7,2];
function openFinal(n){
 closeCrypt();switchLanes();stage=0;nodePractice=false;biome=n-1;
 extra={n,state:'intro',t:0,demo:freePlay};
 go('finale');
 if(n===2){
  Object.assign(extra,{quota:arcadeRun?3+tierFor(2):relayQuota,choice:0,stock:[2,2,2],sent:[],counts:ys.map(()=>0),score:0,wrong:0,
   pulse:ys.map(()=>-9),hint:'先选上方信号，再点右侧入口。沿水道找到左边相同的图案。',msgAt:0})
 }else{
  picks=rewards.slice();reset();phase='play';script=[];sky=Infinity;atp=0;docs=[];chosen=-1;
  Object.assign(extra,{lives:pocketLives(),hand:deck.map(()=>0),left:30,tiles:makePockets()});
  if(tierFor(3)===0)extra.hand[2]=2;
  tell('先点绿色隐窝，拿到浆细胞。点上方卡片，再点左侧空格。')
 }
}
function pauseFinal(){
 if(extra.state==='run'){
  if(isReveal()&&sel>=0&&!document.hidden){sel=-1;tell('已放回卡槽。');return}
  extra.state='pause'
 }else if(extra.state==='pause')extra.state='run'
}
function stepFinal(dt){
 const e=extra;
 if(e.state!=='run')return;
 const prev=e.t;
 e.t=e.n===2?Math.min(relayLimit,e.t+dt):e.t+dt;
 if(e.n===3){
  update(dt);
  if(phase==='done'&&!arcadeRun)recordClear(30);
  if(phase==='lost'||phase==='done')e.state=phase==='done'?'won':'lost';
  if(arcadeRun&&e.state==='won')arcadeWin();
  return
 }
 if(Math.floor(e.t/4)>Math.floor(prev/4))e.stock=e.stock.map(v=>Math.min(3,v+1));
 for(const f of e.sent){
  if(e.t-f.start<travel)continue;
  f.done=true;
  const dest=f.to;
  if(f.id===relayOrder[dest]){
   e.counts[dest]++;e.score++;e.pulse[dest]=e.t;
   relayTip(['巨噬细胞接住了颗粒抗原。','树突状细胞将信息传给了辅助 T。','滤泡树突状细胞留住了免疫复合物。'][f.id])
  }else{
   e.wrong++;relayTip('第 '+(dest+1)+' 路需要'+cargo[relayOrder[dest]][1]+'，请看左侧图案。')
  }
 }
 e.sent=e.sent.filter(f=>!f.done);
 if(e.score===e.quota*relayOrder.length){
  e.state='won';
  if(arcadeRun)arcadeWin();else recordClear(20);
 }else if(e.t>=relayLimit)e.state='lost'
}
function relayTip(msg){extra.hint=msg;extra.msgAt=extra.t}
// 将排列拆为相邻水道的两两交叉，避免多条线在同一点重合。
// 图形、终点和在途信号共用同一条路径，换道只影响新出发的信号。
function weaveChannels(exits){
 const lanes=exits.map((_,i)=>i),paths=lanes.map(i=>[i]);
 for(let step=0;step<lanes.length;step++){
  let changed=false;
  for(let a=step%2;a+1<lanes.length;a+=2){
   if(exits[lanes[a]]<exits[lanes[a+1]])continue;
   [lanes[a],lanes[a+1]]=[lanes[a+1],lanes[a]];changed=true
  }
  if(changed)lanes.forEach((from,row)=>paths[from].push(row))
 }
 return paths
}
function relayRound(){return Math.min(relayRoutes.length-1,Math.floor(extra.t/relayPeriod))}
function channel(r){return relayRoutes[relayRound()][r]}
function destination(r){return channel(r).at(-1)}
function sendSignal(r){
 const e=extra,to=destination(r),id=e.choice;
 if(e.counts[to]===e.quota)return relayTip(both('这一路已经完成，找指示灯还没亮满的伙伴。','This lane is full. Look for an unlit indicator.'));
 if(e.sent.some(f=>f.to===to))return relayTip('信号已经在路上，先送另一路。');
 if(!e.stock[id])return relayTip('这类信号正在补充，可以先发另一种。');
 e.stock[id]--;e.sent.push({path:channel(r),to,id,start:e.t});
 relayTip('第 '+(r+1)+' 路入口  →  第 '+(to+1)+' 路。已发出的信号不会改道。')
}
function channelY(path,p){
 if(path.length===1)return ys[path[0]];
 const v=clamp((p-.08)/.84)*(path.length-1);
 const j=Math.min(path.length-2,Math.floor(v)),u=v-j;
 return lerp(ys[path[j]],ys[path[j+1]],u*u*(3-2*u))
}
const channelX=p=>1320-808*p;
function drawChannels(t){
 for(let r=0;r<ys.length;r++){
  const path=channel(r);
  c.save();c.lineCap='round';c.beginPath();
  for(let h=0;h<=96;h++)c.lineTo(channelX(h/96),channelY(path,h/96));
  for(const [w,col] of [[44,'#092e43'],[35,'#55cabc'],[26,'#145975']]){
   c.strokeStyle=col;c.lineWidth=w;c.stroke()
  }
  c.setLineDash([9,23]);c.lineDashOffset=-t*63;c.strokeStyle='#bffff8';c.lineWidth=5;c.stroke();c.restore();
  for(const p of [.066,.935])txt(c,'‹',channelX(p),ys[p<.5?r:path.at(-1)]-3,44,'#fff6bd',4)
 }
}
function relayScene(){
 const e=extra,t=e.t;
 bg('m2');shade(.15);
 panel(c,-6,-6,1684,149,16,'#0a3749');
 line(arcadeRun?arcadeLabel(2):'2-10   信号接力',165,48,32,285,'#ffe39b');
 line('已送达  '+e.score+' / '+(e.quota*relayOrder.length),161,99,26,280,'white');
 cargo.forEach(([k,name,id,job,color],i)=>{
  const x=320+i*300,sel=e.choice===i,ready=e.stock[i]>0;
  const over=zone(x,12,282,116,()=>{e.choice=i;relayTip(name+'  →  '+deck[id][0]+' · '+job)});
  panel(c,x,12,282,116,24,ready?(sel?color:'#fff5de'):'#90adb4',sel?'#30ffe0':over?'white':'#082a38',sel?6:3);
  nodeArt(k,x+51,71,93,t+i);
  line(name,x+185,45,25,174);
  for(let j=0;j<3;j++)panel(c,x+113+j*49,77,43,22,10,j<e.stock[i]?'#15cdb8':'#567685','#123541',3);
  if(!ready)line('补充中',x+180,90,18,140,'white')
 });
 line('剩余 '+Math.ceil(relayLimit-t)+' 秒',1348,47,30,232,relayLimit-t<=10?'#ff9579':'#ffdf86');
 line(4-Math.floor(t%4)+' 秒后各补 1 枚',1348,97,22,223,'#b3fff1');
 button(1488,28,153,77,'暂停',pauseFinal,'teal');
 const last=relayRound()===relayRoutes.length-1;
 const remaining=relayPeriod-Math.floor(t%relayPeriod);
 const change=last?'最后一轮  ·  五路交叉':remaining+' 秒后水道改变';
 for(const [x,s] of [[281,'接收区   ·   每路 '+e.quota+' 枚'],[922,change],[1490,'从这里发出']]){
  const warn=s===change&&!last&&remaining===1;
  panel(c,x-146,149,292,39,20,warn?'#893d25':'#0a3448e8',warn?'#ffcf68':'#74dbc8',2);
  line(s,x,169,23,269,'#fff2c4')
 }
 drawChannels(t);
 ys.forEach((y,r)=>{
  const [k,name,id,job,col]=cargo[relayOrder[r]],age=t-e.pulse[r],full=e.counts[r]===e.quota;
  panel(c,30,y-57,505,114,47,full?'#155f5a':'#12384ef5',full?'#7bf5c0':col,4);
  nodeArt(k,90,y,98,t+r);
  line(deck[id][0],242,y-23,26,192,col);
  for(let a=0;a<e.quota;a++){
   const x=241+(a-(e.quota-1)/2)*42;oval(c,x,y+21,17,17,a<e.counts[r]?'#ffcb43':'#072332');
   ring(c,x,y+21,16,'#fff1bd',2);if(a<e.counts[r])oval(c,x-4,y+16,6,5,'white')
  }
  if(id===13){
   portrait(11,367,y+6,89);
   if(age<.72)nodeArt('relay',lerp(452,363,age/.72),y-21-25*Math.sin(PI*age/.72),52,t)
  }
  actor(c,deck[id][2],454,y,t+r,age<.72?'act':'idle',age/.72,.78,false,true);
  if(age<.75)burst(c,452,y,age/.75,col);
  if(age<1.2)txt(c,job+' +1',601,y-24-age*12,27,col,6);
  if(full)txt(c,'✓',508,y+33,34,'#8affde',4);
  const to=destination(r),done=e.counts[to]===e.quota,inflight=e.sent.some(f=>f.to===to);
  button(1290,y-51,348,97,done?'已完成':inflight?'传送中…':'入口  '+(r+1),()=>sendSignal(r),done||inflight?'navy':'teal',30)
 });
 for(const f of e.sent){
  const u=clamp((t-f.start)/travel);
  const p=u+Math.sign(f.path[0]-f.to)*.08*Math.sin(PI*u);
  const x=channelX(p)-58*clamp((p-.92)/.08),y=channelY(f.path,p);
  // 换道后只给仍在途的信号保留一条细光轨，抵达后立即消失。
  if(f.path!==channel(f.path[0])&&p<.92){
   c.save();c.beginPath();c.moveTo(x,y);
   for(let h=p;h<=1;h+=.01)c.lineTo(channelX(h),channelY(f.path,h));
   c.strokeStyle='#123448bb';c.lineWidth=10;c.stroke();
   c.strokeStyle=cargo[f.id][4];c.lineWidth=5;c.stroke();c.restore()
  }
  oval(c,x,y,51,51,'#fffce498');ring(c,x,y,49,cargo[f.id][4],4);
  nodeArt(cargo[f.id][0],x,y,100,t,'rush')
 }
 panel(c,97,866,1478,62,29,'#10384bf4');
 line(t-e.msgAt<3?e.hint:'从左侧图案沿水道找入口。交叉处顺着弧线走，不拐进另一条水道。',836,898,26,1385,'#ffefc5')
}

// 3-10。每行各有三张一次性卡、三个敌人。开局五张浆细胞保证可布防。
function makePockets(){
 const tiles=[];
 for(let row=0;row<5;row++){
  const tough=tierFor(3)===2;
  const bag=[tough&&(row===0||row===4)?'g':'p','g',...[ [9,2],[7,16],[15,9],[16,2],[9,7] ][row]];
  for(let j=bag.length-1;j>0;j--){
   const i=Math.floor(Math.random()*(j+1));[bag[i],bag[j]]=[bag[j],bag[i]]
  }
  bag.splice(3+Math.floor(Math.random()*2),0,row%2||tough&&row===2?'strep':'special');
  [1,...bag].forEach((item,i)=>tiles.push({row,col:i+2,item,opened:null}))
 }
 return tiles
}
function coveredAt(row,col){return extra.tiles.some(v=>v.row===row&&v.col===col&&v.opened===null)}
function revealTag(f){
 if(f.leg>=2||f.bound)return f.row===f.origin?'原路前进':'直行';
 if(f.leg===0)return coveredAt(f.row,5)?'转 '+(f.turn+1)+' 路':'直行';
 return coveredAt(f.row,3)?'回 '+(f.origin+1)+' 路':'直行'
}
function revealFork(f){
 if(f.leg===2)return;
 const col=f.leg===0?5:3;
 if(f.x>xs[col])return;
 if(!coveredAt(f.row,col)){f.leg=2;return}
 f.old=f.row;f.row=f.leg?f.origin:f.turn;f.switched=time;f.leg++;
 effect(f.x,ys[f.row],'pop',f.leg===2?'回到原路':'换路')
}
function openPocket(v){
 if(v.opened!==null)return;
 v.opened=time;extra.left--;
 const {row,col,item}=v,x=xs[col],y=ys[row];
 if(typeof item==='number'){
  extra.hand[item]++;
  effect(x,y,'pop','＋'+deck[item][0],'#9affe7');
  tell('得到'+deck[item][0]+'。点上方卡片使用一次，未部署的卡可以留着。')
 }else{
  spawn(row,item);const f=foes.at(-1);f.x=x;
  if(item==='strep')windChain(f,2);
  if(item==='special')f.turn=[2,3,4,1,2][row];
  effect(x,y,'hit','','#ffb668');
  tell(item==='special'?'岔路颗粒！翻开它前面的金色岔口，就能让它直行。':item==='strep'?'菌链蓄力中！带小盾的中性粒细胞能挡一次冲撞，黏液网也能拖住它。':'第 '+(row+1)+' 路出现了'+(item==='g'?'三颗团':'HPV 小病毒')+'！')
 }
}
function revealTap(x,y){
 const row=ys.findIndex(a=>Math.abs(a-y)<68),col=xs.findIndex(a=>Math.abs(a-x)<99);
 if(row<0||col<0)return;
 const tile=extra.tiles.find(v=>v.row===row&&v.col===col&&v.opened===null);
 if(sel<0){
  if(tile)return openPocket(tile);
  return place(x,y)
 }
 if(tile&&sel!==2)return tell('隐窝还没翻开。请选空格，或再点卡片取消。');
 const id=sel;
 if(!extra.hand[id])return;
 place(x,y);
 if(cd[id]>time){
  extra.hand[id]--;cd[id]=0;
  tell(id===16?'小盾可挡一次菌链冲撞，挡住后仍能近身群攻。':id===1?'点场上的浆细胞可抛射，优先打最远的目标。':deck[id][0]+'已使用，剩余 '+extra.hand[id]+' 次。')
 }
}
// 褶皱由两片组织合拢。打开时各自向外卷开，暴露可部署的格子。
function pocketArt(v,active=extra.state==='run'&&sel<0){
 const {row,col,opened}=v,x=xs[col],y=ys[row],safe=col===2,gate=col===5||col===3;
 const p=opened===null?0:clamp((time-opened)/.4);
 if(p===1)return;
 const main=safe?'#109c87':col===5?'#b55928':col===3?'#246f97':'#88395e';
 const light=safe?'#8effd5':col===5?'#ffe187':col===3?'#93faff':'#ffa3bd';
 const over=hit(x-80,y-59,160,118)&&active;
 c.save();c.translate(x,y+(over?-4:0));c.globalAlpha=1-p;
 oval(c,0,42,70,16,'#46203655');
 oval(c,0,3,74,51,'#48253e');
 ring(c,0,0,48+2*Math.sin((page==='finale'?time:animTime)*3+row+col),light,2);
 for(const d of [-1,1]){
  c.save();c.scale(d,1);c.translate(38*p,0);c.rotate(.47*p);
  c.beginPath();c.moveTo(-2,-49);c.bezierCurveTo(35,-64,78,-29,75,6);
  c.bezierCurveTo(76,41,27,61,-2,48);c.bezierCurveTo(21,13,-15,-12,-2,-49);
  c.fillStyle=grad(-53,107,'#fffbdf',light,main);c.fill();c.strokeStyle=over?'#fffbe1':'#562945';c.lineWidth=4;c.stroke();
  c.lineCap='round';
  for(let i=0;i<3;i++){
   c.beginPath();c.moveTo(17+i*15,-36+i*5);c.bezierCurveTo(48+i*10,-17,22+i*23,20,19+i*13,34-i*5);
   c.strokeStyle=main+'a0';c.lineWidth=6;c.stroke();
   c.strokeStyle='#ffffff65';c.lineWidth=2;c.stroke()
  }
  oval(c,32,-34,10,4,'#fff9dc');c.restore()
 }
 const a=1+.04*Math.sin((page==='finale'?time:animTime)*3+row*2+col);
 c.scale(a,a);oval(c,0,0,32,32,main);ring(c,0,0,30,light,4);
 txt(c,safe?'+':gate?(col===5?'转':'回'):'?',0,0,safe?45:gate?29:38,'#fffee0',3);
 c.restore()
}
function drawPockets(){
 if(extra.state==='run')zone(104,188,1567,671,()=>revealTap(...pointer));
 for(const v of extra.tiles)pocketArt(v)
}
function revealHud(){
 const e=extra;
 panel(c,-4,-6,1680,143,12,'#10384b');
 line(arcadeRun?arcadeLabel(3):'3-10   隐窝翻翻乐',157,41,28,273,'#ffdf89');
 line('剩余隐窝  '+e.left,153,93,26,263,'#fff4cf');
 rewards.forEach((id,i)=>{
  const x=309+i*191,n=e.hand[id],on=sel===id;
  const h=zone(x,10,180,116,()=>{
   if(!n)return tell('翻到这张卡才能使用。');
   sel=on?-1:id;
   tell(on?'已取消选择。':id===2?'点场上一个移动目标。':'点空格部署'+deck[id][0]+'，再点卡片可取消。')
  });
  panel(c,x,10,180,116,19,on?'#ffdd81':n?'#fff0c9':'#517685',on?'#ff8734':h?'white':'#052734',4);
  c.save();if(!n)c.globalAlpha=.56;portrait(id,x+60,52,86);c.restore();
  line('×'+n,x+138,52,29,72,n?'#9a4818':'#bad3db');
  line(deck[id][0],x+90,105,21,170,n?'#143e4e':'#c6dfe8')
 });
 button(1477,25,171,79,'暂停',()=>{extra.state='pause'},'teal',29);
 for(const [x,label] of [[300,'点浆细胞手动抛射'],[782,'青色回原路'],[1160,'金色换路']]){
  panel(c,x-150,145,300,40,20,'#2c244de6','#ffc6c5',2);
  line(label,x,165,22,274,'#fff7dc')
 }
 for(const y of ys){
  pic(c,'shield',53,y,63,75);
  if(miss)txt(c,'!',52,y,31,'#fff0a8',4)
 }
 panel(c,38,867,1596,62,28,'#10384bf5');
 line('防线  '+Math.max(0,e.lives-miss)+' / '+e.lives,152,899,26,204,miss?'#ff968b':'#9affe6');
 line(time<until?info:sel>=0?'已选'+deck[sel][0]+'，再点卡片取消。':!e.left?'消灭剩余敌人！':'翻开隐窝找伙伴。翻开「转」和「回」，就能关闭该格的岔口。',875,899,25,1144,'#fff5d4');
 line('敌人  '+foes.length,1536,899,24,172,'#ffce84')
}
function finaleScene(){
 const e=extra,relay=e.n===2;
 if(relay)relayScene();else battle();
 if(e.state==='run')return;
 zones=[];shade(.56);
 const intro=e.state==='intro',won=e.state==='won',pause=e.state==='pause';
 const name=arcadeRun?arcadeLabel(e.n):relay?'2-10   信号接力':'3-10   隐窝翻翻乐';
 plate(284,138,1104,653);
 title(intro?name:pause?'已暂停':won?(relay?'接力成功':'隐窝已清空'):(relay?'时间到':'防线被突破'),836,233,60);
 const back=arcadeRun?openArcade:relay?nodeSelect:cryptMenu;
 if(intro){
  if(relay){
   cargo.forEach(([k,name,id,job,col],j)=>{
    const x=485+j*351;
    nodeArt(k,x-78,360,110,animTime);txt(c,'→',x,360,33,col);portrait(id,x+78,360,124);
    line(name+' · '+deck[id][0],x,451,24,329,col)
   });
   line('先选上方信号，点右侧入口，送给左侧图案相同的伙伴。',836,513,28,986,'white');
   line('每 4 秒各补 1 枚。水道每 7 秒变化，已发出的信号路线固定。',836,566,26,988,'#bbffeb');
   line(relayLimit+' 秒内每路送对 '+e.quota+' 枚。交叉处沿弧线走，送错损失这一枚。',836,620,27,952,'#ffdf95')
  }else{
   for(let i=0;i<4;i++){
    c.save();c.translate(522+i*212-xs[i+2],357-ys[0]);pocketArt(e.tiles[i]);c.restore()
   }
   line('先翻绿色「＋」，选卡后点空格免费部署一次。再点浆细胞可抛射。',836,476,27,1005,'white');
   line('其他隐窝藏着卡片或敌人。提前翻开「转」「回」就能关闭该岔口。',836,540,26,1015,'#baffed');
   line('翻完 30 个隐窝并清场。全场共用 2 点防线，第二次漏怪就失败。',836,605,26,1007,'#ffdf95')
  }
 }else{
  if(relay)nodeArt('relay',836,387,176,animTime);
  else cryptPortrait(16,836,387,176,animTime);
  line(relay?'送达 '+e.score+' / '+(e.quota*relayOrder.length)+'    ·    错送 '+e.wrong+' 枚    ·    用时 '+Math.ceil(e.t)+' 秒':'已翻开 '+(30-e.left)+' / 30    ·    剩余防线 '+Math.max(0,e.lives-miss)+' / '+e.lives,836,522,33,988,'#ffedc1');
  line(pause?name:won?(relay?'信号全部送达。下一站是腭扁桃体隐窝。':'隐窝已清空。下一站是喉部声带。'):relay?'从左边还缺信号的伙伴出发，沿着弧线反向找到右侧入口。':'先搭好后排再翻右侧。点浆细胞可以向远端抛射。',836,599,26,996,'#baffe8')
 }
 button(365,666,277,78,arcadeRun?arcadeTitle():'返回选关',back,'cream',28);
 if(pause||won)button(685,666,302,78,'重新挑战',arcadeRun?guideStart:()=>openFinal(e.n),'teal',28);
 const start=()=>{e.state='run'};
 button(intro||(!pause&&!won)?748:1028,666,intro||(!pause&&!won)?552:277,78,intro?(relay?'开始递送':'开始翻找'):pause?'继续':won?(relay?'第三章':'第四章'):'再试一次',intro||pause?start:won?(relay?cryptMenu:voiceMenu):()=>{openFinal(e.n);extra.state='run'},'gold',30)
}
