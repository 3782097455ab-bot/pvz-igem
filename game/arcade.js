'use strict';
// An arcade run is a replay. Only the campaign writes chapter progress.
let arcadeRun=null;
const arcadeTitle=()=>both('小游戏','Mini-games');
const tierName=i=>both(['简单','中等','困难'][i],['Easy','Medium','Hard'][i]);
const originalTier=n=>n===1?0:1;
const tierFor=n=>arcadeRun?.n===n?arcadeRun.tier:originalTier(n);
const arcadeOpen=n=>freePlay||cleared>=10*n;
const sprintSeconds=()=>[4,3.5,3][tierFor(1)];
const pocketLives=()=>[3,2,1][tierFor(3)];
const voiceLives=()=>[8,6,5][tierFor(4)];
const volleyDelay=()=>[1.25,1,.88][tierFor(4)];
function arcadeLabel(n){
 return tx(specials[n-1])+'   ·   '+tierName(tierFor(n))
}
function openArcade(){
 closeZone();closeVoice();closeCrypt();switchLanes();nodePractice=false;
 go('arcade')
}
function launchArcade(n,tier){
 if(!arcadeOpen(n))return;
 arcadeRun={n,tier};chapterTab=n;
 showGuide(n)
}
function arcadeWin(){
 const {n,tier}=arcadeRun;
 if(!freePlay){
  arcadeStars.add(n+'.'+tier);
  try{localStorage.setItem('epiwatch.arcade.'+n+'.'+tier,'1')}catch{localOK=false}
 }
 go('arcadeWin')
}
const arcadeStars=new Set();
try{
 for(let n=1;n<=4;n++)for(let i=0;i<3;i++){
  const tag=n+'.'+i;
  if(localStorage.getItem('epiwatch.arcade.'+tag)==='1')arcadeStars.add(tag)
 }
}catch{localOK=false}
function arcadeArt(n,x,y){
 c.save();c.translate(x,y);
 const bob=5*Math.sin(3*animTime+n);
 if(n===1){
  foePic('g',51,-5+bob,175);
  portrait(2,-84,bob,95,imageFrame());
 }else if(n===2){
  for(let i=0;i<3;i++)nodeArt(cargo[i][0],(i-1)*92,(i===1?-19:15)+6*Math.sin(animTime*3+i),110,animTime+i);
 }else if(n===3){
  c.scale(.8,.8);
  for(const [j,col] of [[0,2],[2,5],[1,4]]){
   c.save();c.translate(103*(j-1)-xs[col],(j===1?-19:16)+bob-ys[0]);
   pocketArt({row:0,col,opened:null},false);c.restore()
  }
 }else{
  for(let i=0;i<3;i++){
   c.beginPath();c.arc(-62,bob,72+32*i+6*Math.cos(animTime*4),-.77,.77);
   c.strokeStyle='#fffbb3';c.lineWidth=8-i;c.lineCap='round';c.stroke()
  }
  portrait(1,-70,bob,148,imageFrame());foePic('rush',100,-24-bob,99)
 }
 c.restore()
}
function arcadeScene(){
 bg('home');shade(.65);plate(69,45,1534,852);
 title(arcadeTitle(),836,136,58);
 modeButton();
 button(1324,81,195,72,'主菜单',()=>go('home'),'cream',26);
 line(freePlay?both('四款小游戏全部开放，畅玩不记入挑战进度。','All four games are open. Free Play leaves your Challenge record unchanged.'):
 both('挑战模式每通关一个特别关，就能在这里重玩。选择难度开始。','Clear each special stage in Challenge to unlock its three difficulties here.'),836,220,25,1380,'#b7f6eb');
 const captions=[
  both('拦住病毒，划过裂口','Tap viruses and seal cracks'),
  both('顺着水道，送对信号','Trace the signal routes'),
  both('翻开隐窝，守住防线','Open pockets and defend'),
  both('躲开弹幕，蓄力反击','Dodge and power up')
 ];
 for(let n=1;n<=4;n++){
  const x=110+(n-1)*370,m=x+171,open=arcadeOpen(n);
  panel(c,x,273,342,579,26,'#071f30','#062232',4);
  panel(c,x,266,342,577,26,grad(266,577,'#215262','#0b3247'),open?'#f6cf7e':'#67979f',4);
  c.save();c.beginPath();c.roundRect(x+6,272,330,200,21);c.clip();
  const art=imgs[grounds[n-1]];
  c.drawImage(art,x+1,262,350,217);shade(.12);
  arcadeArt(n,m,380);
  c.restore();
  panel(c,x+18,284,84,37,16,'#102c45ee','#ffecaa',2);
  line(n+'-10',x+60,302,21,72,'#fff2c2');
  line(specials[n-1],m,514,34,303,'#ffdf94');
  line(captions[n-1],m,558,22,304,'#c9fff6');
  if(!open){
   c.save();c.translate(m,655);
   c.lineWidth=9;c.strokeStyle='#90b8be';c.beginPath();c.arc(0,-5,23,PI,2*PI);c.stroke();
   panel(c,-36,-6,72,53,11,'#89b4bf');oval(c,0,15,7,7,'#123448');panel(c,-3,17,6,15,3,'#123448');c.restore();
   line(both('挑战模式通关 '+n+'-10 解锁','Clear '+n+'-10 in Challenge'),m,759,24,303,'#fff0c8');
   continue
  }
  for(let i=0;i<3;i++){
   const y=593+i*80,main=originalTier(n)===i;
   const done=arcadeStars.has(n+'.'+i);
   const name=tierName(i)+(main?both('  ·  主线','  ·  Story'):'')+(done?'   ✓':'');
   button(x+26,y,290,61,name,()=>launchArcade(n,i),['teal','cream','pink'][i],25)
  }
 }
}
function arcadeResult(){
 const {n,tier}=arcadeRun;
 bg(grounds[n-1]);shade(.6);plate(317,113,1038,714);
 line(arcadeLabel(n),836,202,32,882,'#b6fff1');
 title(both('挑战成功！','Stage clear!'),836,305,69);
 panel(c,624,387,424,190,58,grad(387,190,'#0a2b3a','#155d68'),'#46a3a4',3);
 arcadeArt(n,836,479);
 const stats=n===1?both('拦截 '+sprint.kills+' 组   ·   修补 '+sprint.seals+' 处裂口',sprint.kills+' stopped   ·   '+sprint.seals+' cracks sealed'):
  n===2?both('送达 '+extra.score+' 枚   ·   错送 '+extra.wrong+' 枚',extra.score+' delivered   ·   '+extra.wrong+' missed'):
  n===3?both('打开 30 个隐窝   ·   剩余防线 '+(extra.lives-miss),'30 pockets opened   ·   '+(extra.lives-miss)+' lives left'):
  both('击破 '+echo.kills+' 个目标   ·   剩余体力 '+echo.hp,echo.kills+' hits   ·   '+echo.hp+' HP left');
 line(stats,836,638,31,837,'#fff0d4');
 button(390,703,273,73,arcadeTitle(),openArcade,'cream',27);
 button(700,703,273,73,'重新挑战',guideStart,'teal',27);
 button(1010,703,273,73,tier<2?tierName(tier+1)+'  →':tx('主菜单'),()=>tier<2?launchArcade(n,tier+1):go('home'),'gold',27)
}
function arcadeGuide(n,v){
 if(!arcadeRun||tierFor(n)===originalTier(n))return v;
 const a=v.slice(),easy=tierFor(n)===0;
 if(n===1){
  a[2]='小病毒点一下，三颗团点两下。裂口要在 '+sprintSeconds()+' 秒内依次点两端，或从一端划向另一端。';
  a[3]='Tap singles once and trios twice. Tap both ends or swipe across a crack within '+sprintSeconds()+' seconds.';
  a[4]='病毒移动更快，三颗团更多。裂口超时会多出两颗小病毒，漏过三组就会失败。';
  a[5]='Faster waves and more trios. A missed crack releases two more viruses. Three leaks end the run.'
 }else if(n===2){
  const q=tierFor(2)+3;
  a[2]='选信号，点右侧入口。沿弧线送到左侧相同图案。每路送对 '+q+' 枚，共 '+q*5+' 枚，限时 63 秒。';
  a[3]='Choose a signal and tap a right inlet. Follow the curve to the matching receiver. Deliver '+q+' per lane, '+q*5+' in total, in 63 seconds.'
 }else if(n===3){
  a[4]='翻开「转」或「回」能关闭岔口。翻完 30 个隐窝并清场。'+(easy?'开局多两张中和抗体，第三次漏怪才会失败。':'两翼多三颗团，中路有菌链，不能漏怪。');
  a[5]='Open T or R to close a crossing. Clear all 30 pockets and enemies. '+(easy?'Start with two spare antibodies and three lives.':'More trios, central strep and no leaks allowed.')
 }else{
  a[4]='按住右下角或空格，或开麦轻哼蓄力。满能量清弹。'+(easy?'初始体力 8，首领弹幕间隔更长。':'初始体力 5，首领弹幕和增援更频繁。');
  a[5]='Hold the pad or Space, or hum with the mic to clear shots. '+(easy?'Start with 8 HP. Boss volleys are less frequent.':'Start with 5 HP. Expect faster volleys and reinforcements.')
 }
 return a
}
