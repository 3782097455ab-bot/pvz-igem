'use strict';
// 第四章仅在试验场中覆盖自由地图。P 小病毒，G 三颗团，R 冲刺，M 黏液栓，L 乳头状瘤灶。
let larynx=null,airDrops=[],airSweeps=[];
const voiceBase=[waves[3],tactics[3],openings[3]];
const voiceDeck=[0,1,17,18,2,9,7,6,8,3,12,11,4,10,16];
deck.push(
 ['杯状细胞',50,-6,'每 6 秒向本路或邻路前方的移动目标抛出黏液，造成 10 点伤害。落点附近减速 5 秒，压住冲刺。'],
 ['纤毛细胞',75,-7,'每 5 秒扫击前方同路所有移动目标，各 10 点。点它发动强扫，击退并打 10 点，黏液或 IgA 内打 30 点。强扫冷却 10 秒。']
);
roles.push('跨路抛黏液','点按整路强扫');period.push(6,5);cooldown.push(9,12);
life.plug=50;
Object.assign(shortNames,{plug:'黏液栓',pap:'乳头状瘤灶'});
threats.plug=['黏液栓','50 点耐久。吸气时移动，发声时停住，后面的颗粒趁机聚拢。先让杯状细胞挂上黏液，再点纤毛细胞整路扫开。'];
threats.pap=['乳头状瘤灶','固定红条，出现时声门内的移动目标提速。12 秒内用效应 T、驻留 T 或 NK 清除。它不会被吹走。'];
targetRoles.pap='处理';
const voiceNotes={
 17:'杯状细胞可分泌黏液。这里取材于声门下等邻近区域。',
 18:'邻近呼吸道的纤毛摆动能运送黏液。强扫是游戏动作。',
 plug:'黏液过度积聚可堵塞气道。黏液栓不属于病原体。',
 pap:'HPV 6、11 型与喉乳头状瘤有关。倒计时与消除是游戏设定。'
};
const voicePlan=[
 ['声门开合','吸气时中路变快，发声时两侧冲刺。让浆细胞守中路，点它抛射。',175,
 '听节拍 2R3 6P2 9P4 13G3 16P1','气流交替 1P5 3R2 5R4 8G3 12P1 15R3 18P5','合声 1R3 4G2 7P4 9R3 13G5 17P1'],
 ['一滴黏液','新伙伴杯状细胞能跨路抛射。落点留下蓝绿色黏液，能压住冲刺。',175,
 '飞沫 1R3 4P4 6R2 10P1 12G3 16P5','聚拢 1G2 4R4 5P2 8R3 11P5 13G4 16R2 20P1','破风 1R4 3R2 6G3 8P5 10P1 12G4 17R3'],
 ['呼吸间隙','黏液栓只在吸气时前进。趁它停下时用浆细胞抛射，或在前面放巨噬细胞。',200,
 '黏液积聚 1M3 4P3 6R2 10G4 13P5 17R3','间歇 1M1 3R4 5G2 8P1 10R3 11M4 15P5 18R2','拥堵 1M4 3R2 6P4 9G1 11R3 14G5 17R4 19P2'],
 ['逆向清扫','点带亮圈的纤毛细胞发动强扫。等目标沾上黏液再点，伤害从 10 提高到 30。',200,
 '借力 1M3 3G3 6R2 9R4 12P1 13P5 16G3','回扫 1R2 3M4 5G2 8P3 10R4 13G1 15P5 18M3 21P2','合拍 1M2 2M4 4R3 7G2 9R4 12P1 15G5 17P3 21R2'],
 ['双路声门','中间扩成第 3、4 两路，吸气时一起加速。杯状细胞可以照顾相邻两路。',225,
 '双轨 2R3 4R4 6P2 9G5 12P6 14M3 16P1','交错 1M4 3R3 5P1 8G2 10R5 12P6 15M3 18G4 20R3','齐进 1R4 3M3 5P6 7G5 10M4 12R2 14P1 17G3 20R4'],
 ['声带隆起','红条是固定的乳头状瘤灶，会让声门里的目标加速。驻留 T 放在第 5 列，守住上下三格。',250,
 '初现 2L3 4R3 6P4 8G5 11M3 15P2 17P1 19R4','狭窄 1M4 4L4 6R3 8P6 10G2 13R4 15P1 18G5 21L3','协防 1L3 3G4 6M3 8R2 11P6 13L4 15R5 17G1 21R3'],
 ['干燥气流','干燥波次中黏液只维持 3 秒。把握强扫时机，或提前用 IgA 铺一段长效减速区。',250,
 '干风 1G4 3R3 5L4 7P1 9M3 11R5 15P6 17G2 21R4','回润 1M3 3M4 4L3 6R2 8R5 10P1 13G6 15G4 18L4 20P3','再起 1M5 2R4 4L3 6R3 8G1 10M2 13P6 15G4 17R5 20L4 23P2'],
 ['两侧夹击','留 75 ATP，把第二名驻留 T 放到第 5 路第 5 列。也可用 NK 应急。',275,
 '两侧 1M3 3L2 5R4 7G2 10P6 12R5 14L5 17M4 19G1 22P3','并发 1L3 3M4 5R3 6P1 8G6 10L5 12R2 14M3 16G4 19P5 22R4','追击 1M2 3L4 4R5 6G3 8P6 10R2 12G1 14L2 16M4 18R3 20G5 24P1'],
 ['守住嗓音','第 5 列由第 2、5 路驻留 T 分守。干燥时黏液只维持 3 秒，黏住后尽快强扫。',275,
 '换气 1R3 3M4 4L2 6G3 8P1 10R5 12M2 14L4 16P6 19G5 21R4','窄门 1M3 2L5 4R4 6R3 8G2 10P6 12M5 14G1 16L3 18R2 20G4 23P3','齐鸣 1L3 2G4 4M3 6R2 7M5 9R4 10P1 12L5 13G6 15R3 17G2 19R5 22L2 24G4 27P1']
].map(([name,tip,atp,...lines],i)=>{
 const n=i+1,lanes=n<5?5:6;
 const rounds=lines.map(l=>{
  const [title,...tokens]=l.split(' ');
  return [title,tokens.map(token=>{
   const [,s,k,r]=token.match(/^(\d+)([PGRML])(\d)$/);
   return [+s,r-1,({P:'p',G:'g',R:'special',M:'plug',L:'pap'})[k],k==='L'?4:7]
  })]
 });
 finale(rounds,lanes,n>=7?6:4);
 const ids=n===1?[0,1,9,2,6,7,11]:n<4?[0,1,9,17,2,6,7]:n<6?[0,18,17,9,2,6,1]:[0,18,17,8,9,2,1,12];
 const spots=[[0,0,0],[n<4?1:18,1,2],[n===1?9:17,3,2]];
 if(n===5)spots.push([9,3,4]);
 if(n>=6)spots.push([8,4,n===8||n===9?1:2]);
 return {name,n,lanes,atp,tip,rounds,ids,spots}
});
const voiceUnlock=i=>i===17?2:i===18?4:1;
function closeVoice(){
 if(!larynx)return;
 [waves[3],tactics[3],openings[3]]=voiceBase;larynx=null;switchLanes()
}
function voiceMenu(){closeZone();closeCrypt();closeVoice();go('voice')}
function enterVoice(n){
 closeCrypt();closeVoice();stage=0;biome=3;nodePractice=false;larynx=voicePlan[n-1];
 const {lanes,rounds,ids,spots,tip}=larynx;switchLanes(lanes);
 waves[3]=rounds;tactics[3]=[['推荐阵容',ids,tip]];openings[3]=[spots];openPicker()
}
const central=r=>r>=2&&r<ys.length-2;
const dryAir=()=>larynx.n===7?wave!==1:larynx.n===8?wave===1:larynx.n===9&&wave>0;
const narrowed=()=>foes.some(f=>f.pap&&f.hp>0);
function airSpeed(f){
 if(f.k==='plug')return voice()?0:1.02;
 const speed=isFast(f)&&!fieldHit(f)?2.15:1;
 return speed*(central(f.row)?(voice()?1:1.32)*(narrowed()?1.32:1):1)
}
function airAction(u,manual=false){
 const x=xs[u.col],y=ys[u.row],cup=u.i===17;
 if(manual&&u.charge>time)return tell('强扫还需 '+Math.ceil(u.charge-time)+' 秒。');
 const targets=foes.filter(f=>f.hp>f.res&&f.k!=='t'&&f.x>x-35&&Math.abs(f.row-u.row)<=(cup?1:0)).sort((a,b)=>a.x-b.x);
 if(!targets.length){if(manual)tell('前方暂无移动目标，强扫已保留。');return}
 u.last=time;
 if(cup){
  const f=targets.find(f=>!fieldHit(f))||targets[0];
  airDrops.push({x,y,f,start:time});f.res+=10
 }else{
  airSweeps.push({x,y,start:time,manual});
  for(const f of targets){
   const wet=fieldHit(f),damage=manual&&wet?30:10;
   f.hp=Math.max(0,f.hp-damage);f.hit=time;
   if(manual){f.push=Math.min(1580-f.x,wet?205:112);f.pushTime=.34}
   effect(f.x,ys[f.row],'hit',manual&&wet?'强扫 −30':'−10',manual?'#affff5':'#ffe497')
  }
  if(manual){u.charge=time+10;return}
 }
 const helper=nearbyHelper(u);if(helper)helper.last=time;
 u.interval=period[u.i]*(helper?2/3:1);u.due=time+u.interval
}
function advanceAir(){
 airSweeps=airSweeps.filter(s=>time-s.start<.58);
 airDrops=airDrops.filter(d=>{
  if(time-d.start<.62)return true;
  const f=d.f;
  f.res-=10;
  if(f.hp){f.hp=Math.max(0,f.hp-10);f.hit=time}
  const col=xs.reduce((best,x,i)=>Math.abs(x-f.x)<Math.abs(xs[best]-f.x)?i:best,0);
  fields.push({col,row:f.row,slow:true,mucus:true,until:time+(dryAir()?3:5)});
  effect(f.x,ys[f.row],'hit','黏附','#bffffa');return false
 })
}
