'use strict';
const baseSkin=[waves[0],tactics[0],openings[0]];
const chapters=[
 ['初次接触',[0,1,2],[[1,1,2],[0,0,1]],'点虚线框放好浆细胞和线粒体，再点开战。记得拾取 ATP。',[
 ['瞄准中路',[[2,2,'p'],[6,2,'p'],[10,1,'p']]],
 ['两路来袭',[[1,2,'p'],[3,1,'p'],[7,3,'p'],[10,2,'p']]]]],
 ['裂口来客',[9,1,0,2],[[9,3,2],[1,1,2],[0,0,0]],'把巨噬细胞放在裂口旁。它能吞掉颗粒和碎屑。',[
 ['皮屑脱落',[[1,2,'special'],[4,3,'special'],[8,1,'p']]],
 ['左右夹击',[[1,1,'special'],[2,3,'special'],[5,2,'p'],[9,0,'p'],[12,4,'p']]]]],
 ['红条警报',[3,1,9,7],[[3,4,1],[1,1,2],[9,3,2]],'感染格出现在红条下。效应 T 能处理同路左右相邻的感染格。',[
 ['识别感染',[[1,1,'t',4],[4,2,'p'],[7,3,'special']]],
 ['双线防守',[[1,3,'t',4],[2,1,'special'],[5,2,'g'],[9,3,'p'],[11,1,'t',5]]]]],
 ['守住这一列',[8,9,1,0],[[8,4,2],[9,3,2],[1,1,2],[0,0,0]],'驻留 T 守住同列的上、中、下三格，适合对付接连出现的感染格。',[
 ['同列出现',[[1,1,'t',4],[3,3,'t',4],[7,2,'g'],[9,1,'special']]],
 ['裂口扩大',[[1,2,'t',4],[3,4,'p'],[5,3,'special'],[8,0,'special'],[11,3,'t',4]]]]],
 ['相邻支援',[9,11,8,2,7],[[9,3,2],[11,2,2],[8,4,2]],'巨噬细胞能清理周围九格内的凋亡细胞。4 秒后破膜冲击将移除本路左侧首位伙伴，屏障也能挡。',[
 ['胞葬初试',[[1,2,'g'],[2,2,'rupture',4],[3,1,'p'],[5,3,'t',4],[8,2,'special']]],
 ['支援侧翼',[[1,1,'g'],[2,3,'g'],[6,1,'t',4],[8,1,'rupture',5],[9,1,'p'],[11,4,'p'],[13,2,'special']]]]],
 ['黏附地带',[6,9,8,11,2],[[9,3,2],[8,4,2],[11,2,2]],'在三颗团前方铺黏膜 IgA，等它进入巨噬细胞的攻击范围。',[
 ['迎面拦截',[[1,2,'g'],[3,3,'special'],[6,1,'t',4]]],
 ['两路夹击',[[1,3,'g'],[3,1,'p'],[5,3,'t',4],[8,1,'g']]],
 ['穿过中路',[[1,2,'f'],[2,0,'special'],[3,4,'special'],[4,3,'rupture',4],[6,2,'g'],[9,1,'t',4]]]]],
 ['紧急转移',[10,8,9,1,0],[[8,4,2],[9,3,2],[1,1,2],[0,0,0]],'点趋化因子，再点驻留 T 和目标空格，把防线移到新的感染列。',[
 ['改变落点',[[1,2,'t',4],[4,2,'special'],[9,1,'t',5]]],
 ['向前一格',[[1,3,'t',5],[3,1,'g'],[5,1,'rupture',5],[7,2,'t',4],[10,4,'p']]],
 ['回到裂口',[[1,3,'f'],[3,1,'t',4],[6,0,'special'],[8,2,'g'],[11,3,'t',4]]]]],
 ['争取时间',[4,3,0,1,9,10],[[0,0,0],[3,4,2],[9,3,2]],'来不及清除红条时，先铺干扰素，争取额外 5 秒。',[
 ['延缓倒计时',[[1,2,'t',4],[3,1,'special'],[6,3,'t',4],[8,2,'p']]],
 ['南北两端',[[1,0,'t',4],[3,4,'t',4],[5,2,'g'],[7,2,'rupture',5],[8,1,'p']]],
 ['集中突破',[[1,2,'f'],[2,3,'special'],[3,1,'t',4],[6,0,'p'],[9,3,'g'],[11,2,'special']]]]],
 ['表皮保卫战',[9,8,1,0,4,12],[[8,4,2],[9,3,2],[1,1,2],[0,0,0]],'给感染格加上干扰素延时，再派 NK 细胞，它就能更快再次出战。',[
 ['守住裂口',[[1,2,'special'],[3,1,'t',4],[6,3,'g'],[9,2,'p']]],
 ['两翼警报',[[1,0,'t',4],[3,4,'t',4],[4,1,'special'],[6,3,'special'],[7,3,'rupture',5],[9,2,'g']]],
 ['最后一波',[[1,2,'f'],[2,0,'special'],[3,4,'special'],[5,1,'t',4],[7,3,'t',4],[8,3,'g'],[9,2,'rupture',5],[10,1,'g'],[12,2,'special']]]]]
];
chapters.forEach((a,i)=>finale(a[4],5,i<3?3:4));
chapters.push(['指尖封口',[],[],'',[]]);
const budgets=[250,125,125,175,175,175,175,175,175,200];
function startingATP(){return cervix?.atp??larynx?.atp??crypt?.atp??budgets[stage]??0}
// 只提示付得起的站位，开战后可以自行补齐。
for(let i=0;i<9;i++){
 const entry=chapters[i];let pool=budgets[i+1];
 entry[2]=entry[2].filter(([id])=>{if(pool<deck[id][1])return false;pool-=deck[id][1];return true})
}
const prizes=[9,7,8,11,6,10,4,12];
let stage=0,cleared=0,localOK=true,award=-1,awaitCard=false,flashAt=-10;
const progressKey='epiwatch.story.v1';
try{const n=Number(localStorage.getItem(progressKey));if(Number.isInteger(n)&&n>=0&&n<=20)cleared=n}catch{localOK=false}
let freePlay=false;
const rewardAt=i=>({15:22,16:25,17:31,18:33,19:41,20:43})[i]??prizes.indexOf(i)+1;
const levelCode=n=>(1+Math.floor((n-1)/10))+'-'+(1+(n-1)%10);
const currentNumber=()=>cervix?40+cervix.n:larynx?30+larynx.n:crypt?20+crypt.n:stage;
const owned=i=>freePlay||rewardAt(i)<=cleared;
const usable=i=>freePlay?bookCards.includes(i):cervix?zoneDeck.includes(i)&&cervix.n>=zoneUnlock(i):larynx?voiceDeck.includes(i)&&larynx.n>=voiceUnlock(i):crypt?cryptRoster.includes(i)&&crypt.n>=(i===15?3:i===16?6:1):nodeMode()?nodeDeck.includes(i)&&(i<13||(nodePractice?prizes.indexOf(i)<stage-1:owned(i))):i<13&&(!stage||owned(i));
const unlockedReward=n=>bookCards.find(i=>rewardAt(i)===n)??-1;
const legacyWins=new Set();
try{
 for(let n=31;n<=50;n++)if(localStorage.getItem('epiwatch.'+(n<=40?'voice.':'zone.')+((n-1)%10+1))==='1')legacyWins.add(n);
 refreshProgress();
}catch{localOK=false}
function refreshProgress(){
 try{
  const n=Number(localStorage.getItem('epiwatch.campaign'));
  if(Number.isInteger(n)&&n>cleared&&n<=50)cleared=n
 }catch{localOK=false}
}
window.addEventListener?.('storage',e=>{if(e.key==='epiwatch.campaign')refreshProgress()});
function recordClear(n){
 if(!n||arcadeRun||freePlay||nodePractice||n!==cleared+1)return false;
 refreshProgress();if(n<=cleared)return false;
 cleared=n;while((cleared+1)%10!==0&&legacyWins.has(cleared+1))cleared++;
 try{
  localStorage.setItem('epiwatch.campaign',String(cleared));
  localStorage.setItem(progressKey,String(Math.min(20,cleared)))
 }catch{localOK=false}
 return true
}
const needT=()=>waves[biome].some(([,list])=>list.some(e=>['t','pap','persist','cluster'].includes(e[2])||biome===4&&e[2]==='special'));
const slots=()=>cervix?cervix.ids.length:larynx?larynx.ids.length:crypt?crypt.ids.length:stage?chapters[stage-1][1].length:capacity[biome];
const label=()=>cervix?'5-'+cervix.n+'  '+cervix.name:larynx?'4-'+larynx.n+'  '+larynx.name:crypt?'3-'+crypt.n+'  '+crypt.title:stage?(nodeMode()&&nodePractice?'练习 ':'')+levelNo(stage)+'  '+chapters[stage-1][0]:maps[biome]+'  ·  自由挑战';
function launchStage(n,m=0){
 if(!freePlay&&n>Math.min(19,cleared+1))return;
 if(n>10)return enterNode(n,false);
 switchLanes();chapterTab=1;nodePractice=false;[waves[1],tactics[1],openings[1]]=baseNode;
 stage=n;biome=n?0:m;
 if(stage===10)return beginSprint(false);
 if(stage){
  const [name,ids,spots,tip,rounds]=chapters[n-1];
  waves[0]=rounds;tactics[0]=[['推荐阵容',ids,tip]];openings[0]=[spots]
 }else [waves[0],tactics[0],openings[0]]=baseSkin;
 openPicker()
}
function victory(){
 const n=currentNumber();
 award=recordClear(n)?unlockedReward(n):-1;
 awaitCard=award>=0;flashAt=awaitCard?-10:animTime;go('prize')
}
function proceed(){
 const n=currentNumber();
 if(!n||n%10===0)return selectChapter(n?Math.min(5,n/10+1):biome+1);
 enterLevel(n+1)
}
