'use strict';
// 第三章独立试验。复用战斗结算，关序与推荐阵容不写入主线。
const cryptPlan=[
 ['第一道弯','第 4 列有褶皱。看箭头预判出口，点浆细胞抛射，或开探灯让直射越过弯道。',
  '单弯 2D3 6P2 10P4 14D3','两翼 1D2 5P4 9D4 13P2'],
 ['隔弯追击','上、下两路都向中间拐。先点远端的浆细胞抛射，另一边用探灯抢时间。',
  '追踪 2U4 5P3 8D2 12P1 16U5','汇入中路 1D2 4U4 7G3 11P5 15U4'],
 ['提前封口','在第 4 列铺黏膜 IgA，碰到蓝区的岔路颗粒沿原路走。巨噬细胞守住弯口。',
  '先封上路 1D2 4D2 7G2 11P4 14U5','再封下路 1U5 4G4 8U5 11D1 14D2 17P3'],
 ['三路汇合','新增回流球囊。点球囊再点拥挤的一路，推远移动目标。已转弯的颗粒不会再拐一次。',
  '合流 2D2 4U4 6G3 10P3 14D2','错开两侧 1U5 4D1 8P3 10G4 14U4','回流 1D2 3U4 5G3 8P3 11U5 14D2'],
 ['清理弯口','凋亡细胞会在弯口破膜。巨噬细胞靠近后可清理，球囊推不走破膜冲击。',
  '弯前 1U4 4H3 6P2 9G4 12D2','弯后 1D1 3H2 6G2 8U5 12H4 16P3','两处预警 1U4 3H3 6G1 9D2 11H1 14U5 18P3'],
 ['锁定出口','第 5 路和第 3 路都能转到第 4 路。先判断哪些该封，哪些放过去集中拦。',
  '向下汇合 1D3 3U5 6G4 9P3 12U5 15D3','向上汇合 1U3 4D1 6P2 8G2 12U3 14D1 16H2','分流 1D1 3U3 5D3 8G2 11U5 14H4 17D2'],
 ['褶皱红格','红条交给驻留 T 或效应 T。探灯、球囊和 IgA 都不能处理固定感染格。',
  '中线 2D2 4T3 6P3 9U4 12G3 16D1','两翼 1U5 3T2 6G4 8D1 10T4 13P3 16U4','弯口守卫 1D3 4T4 6G2 9D1 12U3 15T2 18H3'],
 ['相向换路','同一路可能先向上、再向下。看每颗的箭头，别把上一颗的落点当成下一颗的出口。',
  '交叉 1U3 4D3 6T3 8G2 11U4 13D2 16P4','反向 1D2 3U3 5H3 7D3 10T4 12U4 14G4 17U5','错峰 1U4 3D3 5T2 7G3 9U3 11H4 13D2 16T4 19D1'],
 ['隐窝保卫战','两翼向中间收拢，随后反向分流。先守第 4 列，再把球囊留给聚集的那一路。',
  '回旋 1D2 3U4 5T2 7G3 9H2 11D1 15P2 18T4','双弯 1U5 3D3 5T4 7P4 9U3 11D1 13T2 15H4 17G2 20U4','五路合围 1U3 3D2 5T3 7G3 9H5 11U4 13D3 15G4 17T4 19D1 21U5 24P2']
].map(([title,tip,...waves],i)=>{
 const rounds=waves.map(line=>{
  const [name,...entries]=line.split(' ');
  return [name,entries.map(str=>{
   const [,s,key,num]=str.match(/^(\d+)([UDPGTH])(\d)$/),r=num-1;
   if(key==='U'||key==='D')return [+s,r,'special',r+(key==='U'?-1:1)];
   if(key==='T'||key==='H')return [+s,r,key==='T'?'t':'rupture',3];
   return [+s,r,key==='G'?'g':'p']
  })]
 });
 finale(rounds,5);
 const ids=i<2?[0,1,2,7,9,10,11]:i<6?[0,9,1,6,2,7,11]:[0,1,8,9,6,2,10];
 const spots=i<2?[[0,0,0],[1,1,2],[9,3,2]]:i<6?[[0,0,0],[9,3,2],[1,1,1]]:[[0,0,0],[8,3,2],[1,1,1]];
 return {title,tip,rounds,ids,spots,atp:i<6?175:i===8?225:200,n:i+1}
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
 txt(c,'第三章试验场   ·   腭扁桃体隐窝',836,122,43,'#ffe4a6');
 line('第 4 列挡住后排直射。沿弯道看出口，开探灯或用抛射越过褶皱。',836,194,26,1350,'#c3fff3');
 cryptPlan.forEach(({n,title,rounds},j)=>{
  const x=163+j%3*457,y=252+Math.floor(j/3)*137;
  button(x,y,427,78,'3-'+n+'   '+title,()=>enterCrypt(n),n===1||n===4?'gold':'teal',29);
  line(rounds.length+' 波   ·   '+(n===1?'解锁探灯':n===4?'解锁球囊':rounds[0][0]),x+214,y+105,22,407,'#fff0cb')
 });
 for(let j=0;j<2;j++){
  const x=162+j*690;panel(c,x,675,659,109,22,'#0b3246','#45888b',3);
  cryptIcon(j,x+62,730,85);line(toolBook[3+j][0]+'   ·   '+(j?'25 ATP，冷却 20 秒':'免费，冷却 16 秒'),x+124,708,25,512,'#ffda82','left');
  line(j?'将一路移动目标推回约一格，保留换路记录。':'照亮一路 7 秒，让直射穿过弯口。',x+124,751,22,520,'#d0fff7','left')
 }
 txt(c,'独立试玩   /   不写主线进度   /   3-10 留待特别关设计',836,827,23,'#bde8e6')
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
  const moved=foes.filter(f=>f.row===row&&f.k!=='t'&&f.x<1575);
  if(!moved.length)return tell('本路没有可推回的移动目标。');
  atp-=25;
  for(const f of moved){f.push=Math.min(1575-f.x,210);f.pushTime=.32}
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
 const arrows=new Map();
 for(const f of foes)if(f.species==='fork'&&!f.bound&&!f.switched&&!arrows.has(f.row))arrows.set(f.row,f.turn);
 for(const [r,to] of arrows){
  const y=ys[r],ty=ys[to];c.save();c.strokeStyle='#522148';c.lineWidth=12;
  c.beginPath();c.moveTo(893,y);c.bezierCurveTo(740,y,832,ty,685,ty);c.stroke();c.strokeStyle='#ffe45d';c.lineWidth=6;c.stroke();
  c.beginPath();c.moveTo(667,ty);c.lineTo(693,ty-16);c.lineTo(693,ty+16);c.closePath();c.strokeStyle='#522148';c.lineWidth=4;c.fillStyle='#fff178';c.stroke();c.fill();c.restore()
 }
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
