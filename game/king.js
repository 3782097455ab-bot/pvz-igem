'use strict';
threats.king=['HPV 大魔王','守住五路，拆掉八段护甲。裂口、接力、隐窝和声波各有一次反击机会。最后一段藏在两份检查记录里。'];
targetRoles.king='首领';
zoneNotes.king='多种 HPV 相关情境由同一角色演绎。各案例彼此独立。';
const kingKey='epiwatch.king.v1';
const kingCards=[0,1,9,2,3,12,19,20];
const kingActs=[
 [4,'无声入场','宫颈筛查 · 初次检查','我最近挺好的，没觉得哪儿不舒服。','这次筛查查出了高危型 HPV。很多人感染后没有明显不适。先把这次的结果留好。','点虚线框布阵，开战后留意需要标记的位置。','2P3 5P2 9P4 12P1 14P5'],
 [0,'裂口佯攻','皮肤科 · 手指','我手指上长了个小疙瘩，摸着有点糙。','有些类型的 HPV 会引起寻常疣。手指上长了疣，尽量别去抠它。','盯住发红的裂口，沿着它划一下。点一下也行。','1P5 3P1 7G3 10P4 13P2 15P1'],
 [1,'信号岔道','查体 · 颈部淋巴结','医生，您刚才摸我脖子，是在看什么呀？','我在检查淋巴结。附近组织里的抗原会随淋巴液到这里，免疫细胞在这儿识别它们。','从左边亮起的接收点沿线往回找，再点右边的信使。','1G2 4P4 6P1 8P3 11G5 14P2 16P4'],
 [2,'藏入隐窝','耳鼻喉科 · 口咽','这几天咽口水的时候，嗓子有点疼。','扁桃体表面有些小凹陷，叫隐窝。部分口咽癌与 HPV 有关，但嗓子疼有很多原因，光凭这一点判断不了。','翻开隐窝，找出藏起来的伙伴。','1P1 3G4 5P3 7P5 10G2 12P4 16P1'],
 [3,'断续声波','耳鼻喉科 · 喉部','今天早上打电话，说着说着，嗓子就哑了。','声音嘶哑有很多原因。这个病例里，喉乳头状瘤影响了声带振动。这类病变常和 HPV 6 型或 11 型有关。','等光点进入金色区域，按空格或点声波。','1G3 3P4 5P2 7G1 9P5 11G4 14P3 16P2'],
 [4,'旧址再现','宫颈筛查 · 后来复查','上次的报告我也带来了。跟这次比，有变化吗？','这次又查出了同一种高危型 HPV。我们把两次的结果放在一起看，再决定接下来怎么检查。','五张地图各占一路。找回第一次检查留下的金圈。','1G5 3P2 5D3 7P1 9G4 13P3 15P2 18P5'],
 [4,'双重干扰','复诊 · 宫颈细胞','两次都查出来了，我是得癌症了吗？','查出 HPV 不等于得了癌症。高危型 HPV 持续感染可能引起癌前病变，后续要结合检查结果来判断。','先解开紫锁，再阻止细胞团扩展。','1G1 3P5 4C4 7G3 10P2 12D2 14P4 16G5 18P1'],
 [4,'最后一格','宫颈筛查 · 两份记录','我最近挺好的，没觉得哪儿不舒服。','她两次来都没觉得不舒服。把报告放在一起，才能看到同一种高危型 HPV 又出现了。','守住最后一波。清场后，把两份记录叠在一起看。','1F3 2P1 3G4 5D3 7P5 9G2 11P3 13C5 15G1 17P4 19P2 20P5']
].map(([site,name,visit,quote,doctor,tip,data])=>({site,name,visit,quote,doctor,tip,
 events:data.split(' ').map(s=>[Number(s.slice(0,-2)),Number(s.at(-1))-1,({P:'p',G:'g',D:'persist',C:'cluster',F:'f'})[s.at(-2)]])}));
let king;
function kingBook(from='zone'){showBook(from);tab=1;detail=bookEnemies().indexOf('king')}
function kingLoad(){
 try{
  const v=JSON.parse(localStorage.getItem(kingKey));
  if(v&&Number.isInteger(v.n)&&v.n>0&&v.n<8&&Number.isFinite(v.atp)&&Array.isArray(v.spent)&&Array.isArray(v.team)&&v.team.every(([i,col,r])=>(kingCards.includes(i)||i===16)&&xs[col]&&r>=0&&r<5))return v
 }catch{}
 return {n:0,team:[],spent:[],atp:350}
}
function openKing(){
 closeVoice();closeCrypt();closeZone();switchLanes();stage=0;biome=4;nodePractice=false;
 king={save:kingLoad()};go('king');kingRestore()
}
function kingMode(mode){
 king.mode=mode;king.elapsed=0;king.hint='';king.drag=null
}
function kingRestore(){
 const {n,team,spent}=king.save,a=kingActs[n];
 king.n=n;king.mark=king.save.mark===1?1:0;king.solved=false;king.step=0;king.errors=0;
 cervix={n:10,ids:kingCards,name:'无声的最后一格',tip:a.tip,atp:king.save.atp};
 waves[4]=kingActs.map(v=>[v.name,v.events]);
 tactics[4]=[['终章阵容',kingCards,a.tip]];
 openings[4]=[n?[]:[[0,0,0],[9,3,1],[1,1,2],[19,1,3],[20,4,3]]];
 picks=kingCards.slice();reset();wave=n;script=a.events.map(v=>v.slice());
 units=team.map(v=>newUnit(...v));for(const r of spent)docs[r].state='spent';
 kingMode('story')
}
function kingAdvance(){
 if(king.n===7){
  try{localStorage.setItem('epiwatch.zone.10','1');localStorage.setItem(kingKey,'null')}catch{localOK=false}
  kingMode('win');return
 }
 const save={n:king.n+1,mark:king.mark,atp:Math.min(475,atp+50+coins.length*25),
  team:units.filter(u=>!u.breakAt).map(u=>[u.i,u.col,u.row]),
  spent:king.n===4?[]:docs.filter(v=>v.state==='spent').map(v=>v.row)};
 try{localStorage.setItem(kingKey,JSON.stringify(save))}catch{localOK=false}
 king.save=save;kingRestore()
}
function kingTick(dt){
 if(paused)return;
 king.elapsed+=dt;
 if(king.mode==='mark'&&king.elapsed>=1.4)kingSolve();
 if(king.mode==='fade'&&king.elapsed>=.52)kingMode('field');
 if(king.mode==='hit'&&king.elapsed>=1.16){kingAdvance();return}
 if(king.mode!=='field')return;
 update(dt);
 if(phase==='lost')return;
 if(!king.solved&&(phase==='done'||phase==='play'&&clock>=6&&king.n!==7)){
  kingMode('counter');king.unlock=false;king.overlayAt=Infinity;king.pocket=Math.floor(Math.random()*3);king.route=Math.random()<.5?0:1;sel=-1;focus=carrier=null
 }else if(phase==='done')kingMode('hit')
}
function kingSolve(){
 king.solved=true;
 if(phase==='done'){kingMode('hit');return}
 if(king.n===4){
  for(const f of foes)if(f.k!=='t'){f.hp=0;effect(f.x,ys[f.row],'hit')}
  foes=foes.filter(f=>f.hp);shots=shots.filter(s=>s.f.hp)
 }else for(const f of foes){
  if(f.k==='t'){f.mark=true;f.deadline+=3}
  else f.held=time+3
 }
 atp+=25;kingMode('field');
 tell(king.n===4?'声波清掉了移动目标！继续守住五路。':'反击成功，获得 25 ATP。守到这波结束就能击碎一格护甲。')
}
function kingMiss(s){
 king.errors++;king.hint=s
}
function kingDown(e){
 king.drag=null;
 if(king.mode==='counter'&&king.n===1){
  king.drag=point(e);world.setPointerCapture?.(e.pointerId)
 }
}
function kingMove(e){
 if(!king.drag||king.mode!=='counter')return;
 const [x,y]=pointer;
 if(Math.hypot(x-king.drag[0],y-king.drag[1])>45&&Math.abs(x-838)<240&&Math.abs(y-ys[king.route?3:1])<57){
  king.drag=null;kingSolve();king.ignore=e.pointerId;zones=[]
 }
}
function kingPause(){
 if(king.mode==='field'&&phase!=='lost')pause(!paused);
 else if(king.mode==='story')zoneMenu();
 else if(king.mode==='restart')kingMode('story')
}
function kingKeyPress(e){
 if(e.code!=='Space'&&e.key!=='Escape')return;
 e.preventDefault();
 if(e.code==='Space'&&king.mode==='counter'&&king.n===4)kingBeat();
 else if(e.code==='Space'&&king.mode==='story')kingMode('fade');
 else if(king.mode==='counter'&&e.key==='Escape')zoneMenu();
 else kingPause();
 render()
}
function kingBeat(){
 if(Math.abs(kingBeatX()-836)<=110)kingSolve();
 else kingMiss('差一点！等光点滑到金色的那一段再按。')
}
function kingBeatX(){return 836-370*Math.cos(king.elapsed*1.7)}
function kingGround(){
 const n=king.n,draw=m=>bg(grounds[m]);
 draw(kingActs[n].site);
 if(n<5)return;
 // Clip full maps instead of stretching the cells. The grid and all input coordinates stay put.
 const horizontal=n===5||n===7&&clock<10;
 for(let j=0;j<5;j++){
  c.save();c.beginPath();
  if(horizontal)c.rect(0,ys[j]-68,1672,136);else c.rect(xs[j]-98,184,196,680);
  c.clip();draw(j);c.restore()
 }
}
function kingSpaces(){
 return ys.flatMap((y,row)=>xs.map((x,col)=>[col,row])).filter(([col,row])=>!units.some(u=>u.row===row&&u.col===col))
}
function kingScene(){
 const m=king.mode;
 if(m==='story')return kingStory();
 if(m==='restart'){
  kingStory();zones=[];shade(.75);plate(390,259,892,418);
  line('从第一幕重新开始？',836,361,44,780,'#ffdc8b');
  line('重新开始会替换上一次保存的终章进度。',836,441,26,784,'#fff5d7');
  button(475,521,330,77,'保留进度',()=>kingMode('story'),'teal',28);
  button(864,521,330,77,'重新开始',()=>{try{localStorage.setItem(kingKey,'null')}catch{}openKing()},'cream',28);
  return
 }
 if(m==='win')return kingEnd();
 battle();
 panel(c,0,136,1672,55,0,'#112a40','#356372',2);
 const n=king.n;
 if(n===0&&king.solved&&m==='field'){const x=xs[king.mark?5:3];ring(c,x,ys[4],43,'#a27729',9);ring(c,x,ys[4],42,'#ffed79',5)}
 kingArt(56,161,66,animTime,8-n);
 line('HPV 大魔王',180,164,26,187,'#ffe9b1');
 for(let j=0;j<8;j++)panel(c,293+j*53,152,48,22,7,j+n+(m==='hit'?1:0)<8?'#ff7695':'#35526b','#122334',2);
 line('第 '+(n+1)+' 幕   ·   '+kingActs[n].name,918,164,26,360,'#fff3d5');
 line(phase==='plan'?'补好阵容，点右上角开战':king.solved?'继续防守，清场即可破甲':n===7?'清场后对照报告':'反击倒计时  '+Math.max(0,Math.ceil(6-clock))+' 秒',1350,164,24,482,'#94ffe8');
 if(paused||phase==='lost'){
  zones=[];shade(.67);plate(427,269,818,425);
  title(phase==='lost'?'再守一次':'战斗暂停',836,353,50);
  line(phase==='lost'?loss+'，可以从这一幕重新布阵。':'阵容会保留到下一幕。退出后从本幕开头继续。',836,430,26,730,'#efffdb');
  button(505,498,318,80,'第五章选关',zoneMenu,'cream',30);
  button(852,498,318,80,phase==='lost'?'重试本幕':'继续战斗',phase==='lost'?kingRestore:()=>pause(false),'teal',30);
  if(paused)button(703,605,266,51,'重新布阵',kingRestore,'navy',22);
  return
 }
 if(m==='field')return;
 zones=[];
 if(m==='fade'){
  const u=clamp(king.elapsed/.52),[dx,dy]=kingSites[kingActs[n].site];
  const x=320+dx,y=157+dy,r=19+1760*u*u;
  c.save();c.beginPath();c.rect(0,0,1672,941);c.moveTo(x+r,y);c.arc(x,y,r,0,TAU);c.clip('evenodd');
  kingStory();c.restore();zones=[];
  ring(c,x,y,r,'#ffdf8a',8);ring(c,x,y,r+12,'#fff5bc91',3)
 }
 if(m==='mark'){
  shade(.59);
  kingReport(627,323,0);
  ring(c,978,398,30+25*clamp(king.elapsed), '#ffdd7f',4);
  line('第一份报告留好了。',836,582,34,900,'#fff4c8')
 }
 if(m==='deploy'){
  panel(c,148,42,1380,120,24,'#0b3349','#94edcf',3);
  cryptPortrait(16,265,98,126,animTime,10);
  line('中性粒细胞   ·   免费部署一次',839,82,30,970,'#ffdc83');
  line('点亮框选择位置，开战后它会近身攻击这一行的敌人。',839,127,23,970,'#fff4ce');
  for(const [col,row] of kingSpaces()){
   const x=xs[col],y=ys[row];
   panel(c,x-80,y-48,160,96,18,'#67ffdf44','#08877b',4);
   zone(x-80,y-50,160,100,()=>{
    units.push(newUnit(16,col,row));kingSolve();tell('中性粒细胞已加入第 '+(row+1)+' 路。')
   })
  }
 }
 if(m==='counter')kingCounter();
 if(m==='hit'){
  const a=king.elapsed/1.16;shade(.5);kingArt(836+Math.sin(a*53)*9,432,343,animTime,7-n);
  burst(c,836,380,a,'#ffd66a',45,457);
  title(n===7?'最后一格，找到了！':'护甲破裂',836,691,54)
 }
}
