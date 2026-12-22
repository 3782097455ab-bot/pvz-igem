'use strict';
// 每行是一个波次。事件使用 [相对秒数, 从 0 开始的路, 类型, 可选列]。
const waves=[
 [
  ['裂口初现',[[1,2,'special'],[4,1,'p'],[7,3,'t',4],[10,3,'special']]],
  ['两翼剥落',[[1,1,'special'],[2,3,'special'],[5,2,'g'],[9,1,'t',4],[11,0,'p'],[13,4,'special']]],
  ['中路回攻',[[1,2,'f'],[2,0,'special'],[3,4,'special'],[6,2,'t',4],[8,3,'g'],[11,1,'special'],[14,2,'special']]]
 ],[
  ['瞄准后排',[[1,2,'special'],[3,2,'p'],[6,1,'t',4],[9,3,'p'],[11,1,'special']]],
  ['交替投球',[[1,3,'special'],[2,1,'special'],[4,2,'g'],[7,3,'t',4],[9,0,'p'],[12,1,'g']]],
  ['掩护推进',[[1,1,'f'],[2,2,'special'],[3,4,'special'],[5,2,'g'],[7,2,'t',4],[9,0,'p'],[11,4,'g'],[14,1,'special']]]
 ],[
  ['第一次拐弯',[[1,2,'special'],[5,1,'t',4],[8,3,'p'],[12,1,'special']]],
  ['汇入中路',[[1,1,'special'],[3,2,'g'],[4,4,'special'],[7,3,'t',4],[10,0,'p'],[12,1,'special']]],
  ['岔口合围',[[1,3,'f'],[2,4,'special'],[3,2,'special'],[6,3,'g'],[8,2,'t',4],[9,0,'special'],[11,1,'g'],[14,1,'special']]]
 ],[
  ['发声与呼吸',[[1,1,'special'],[4,2,'special'],[6,3,'t',4],[8,3,'special'],[11,2,'p']]],
  ['两侧齐冲',[[1,1,'special'],[1,3,'special'],[4,2,'g'],[5,2,'special'],[8,1,'t',4],[10,1,'special'],[13,2,'special']]],
  ['连续换气',[[1,2,'f'],[2,1,'special'],[2,3,'special'],[4,0,'p'],[5,2,'special'],[6,4,'p'],[8,2,'t',4],[9,3,'g'],[10,1,'special'],[13,2,'special']]]
 ],[
  ['纵向设防',[[1,2,'special'],[3,1,'special'],[5,3,'p'],[8,3,'special'],[11,2,'p']]],
  ['交界右移',[[1,1,'special'],[2,3,'special'],[3,2,'g'],[8,0,'special'],[10,4,'special'],[12,1,'p'],[15,2,'special']]],
  ['多点告急',[[1,2,'f'],[2,1,'special'],[3,3,'special'],[5,4,'p'],[7,0,'g'],[8,0,'special'],[9,4,'special'],[12,2,'g'],[15,2,'special'],[16,1,'special']]]
 ]
];
// 编排时只处理末波。旗手先入场，随后邻路交错增援，原有教学事件仍按原顺序发生。
function finale(rounds,lanes,escort=4){
 const last=rounds.at(-1),old=last[1];
 const flag=old.find(e=>e[2]==='f')?.[1]??Math.floor((lanes-1)/2);
 const tail=old.filter(e=>e[2]!=='f').map(([s,...args])=>[s+2,...args]);
 const guard=Array.from({length:escort},(_,j)=>{
  const reach=Math.ceil((j+1)/2),lane=(flag+(j%2?-reach:reach)+lanes)%lanes;
  return [2.25+j*1.25,lane,'p']
 });
 last[1]=[[1,flag,'f'],...guard,...tail].sort((a,b)=>a[0]-b[0])
}
waves.forEach(w=>finale(w,5));
const tactics=[
 [
  ['清屑近战',[9,2,8,7],'巨噬细胞放第 3 路第 4 列，每波首次清屑掉 ATP。屏障挡住三颗团时，巨噬细胞一口吞下整团。'],
  ['远程守线',[0,1,3,2],'浆细胞守第 3 路，线粒体放后方。留 25 ATP 点掉从裂口钻出的漏网颗粒。']
 ],[
  ['相邻掩护',[1,11,8,2,0],'浆细胞守第 3 路，辅助 T 紧挨在它上方。辅助 T 可替相邻单位挡球，每 10 秒一次。'],
  ['转移避球',[9,3,7,10,2],'把巨噬细胞放在右侧，红圈亮起后用趋化因子把目标移到别路，避开干扰球。']
 ],[
  ['弧线追击',[1,3,0,2,10,7],'浆细胞放第 3 路左侧，趁箭头颗粒还没拐弯，点浆细胞抛射追踪。'],
  ['岔口拦截',[6,9,8,11,2,7],'在第 4 列铺黏膜 IgA，阻止换路。让巨噬细胞守在岔口旁，吞下被黏住的三颗团。']
 ],[
  ['减速围捕',[6,9,7,3,11,2,10],'先在第 2 路铺黏膜 IgA，巨噬细胞守中路。蓝区会压住冲刺，屏障可拖住下一批。'],
  ['跨路支援',[1,0,8,10,7,2,4],'第 2 路先放浆细胞。用趋化因子调往亮线路，重新就位后可以立即自动攻击。']
 ],[
  ['逐列移动',[8,9,10,4,12,2,11,6],'驻留 T 放第 3 路第 4 列，上下都能守。亮线移动后用趋化因子移位，NK 补漏。'],
  ['横向应急',[0,1,3,4,7,10,2,12],'效应 T 沿路调位。先铺干扰素，NK 处理延时目标后，部署冷却从 16 秒缩短到 5 秒。']
 ]
];
let wave=0,links=0,bonus=0,practice=false;
function waveTime(){return phase==='play'?Math.max(0,clock):time}
// Keep compulsory lessons, special abilities, infected tiles and flag times.
// Optional movement pressure costs 1 (single) or 3 (cluster). Never raise the budget.
function sequence(random=Math.random){
 const template=waves[biome][wave][1];
 if(nodeMode())return nodeSequence(template,random);
 if(stage===1||stage===2||(biome===4&&!cervix)||wave===0)return template.map(e=>e.slice());
 const choices=template.filter(e=>e[2]==='g'&&!(stage===6&&wave===1));
 const flex=choices[Math.floor(random()*choices.length)];
 const result=[];
 for(const e of template){
  const [sec,row,kind]=e;
  if(e===flex&&random()<.42){
   // A lighter staggered pair occupies a little less budget than one compact trio.
   result.push([sec,row,'p'],[sec+2.25,row,'p']);
  }else if(kind==='p'){
   const shifted=sec+(random()<.5?-.55:.55);
   result.push([Math.max(1,shifted),row,'p'])
  }else result.push(e.slice())
 }
 return result.sort((a,b)=>a[0]-b[0])
}
function tacticId(){return tactics[biome].findIndex(([,ids])=>ids.length===picks.length&&ids.every(i=>picks.includes(i)))}
function planTip(){const k=tacticId();return k<0?'自选阵容。留意战场预告，波次之间补给 25 ATP。':tactics[biome][k][2]}
function preset(k){picks=[...tactics[biome][k][1]];hover=-1;pickNote='';describe(picks[0]);tell(planTip())}
function nextWave(){
 if(page==='king'||wave===waves[biome].length-1){phase='done';return}
 salvage=true;wave++;script=sequence();next=0;clock=-5;
 atp+=25;bonus+=25;effect(124,104,'pop','+25');
 tell('第 '+(wave+1)+' 波 · '+waves[biome][wave][0]+'，补给 25 ATP，5 秒后继续。')
}
function link(x,y,msg){links++;effect(x,y,'pop',msg,'#98ffe4')}
function nearbyHelper(u,shield=false){
 return units.find(v=>v.i===11&&v.mute<=time&&Math.abs(v.col-u.col)+Math.abs(v.row-u.row)===1&&(!shield||v.cover<=time))
}
function blocking(f){
 return units.find(u=>u.i===7&&u.row===f.row&&u.mute<=time&&f.x>=xs[u.col]-4&&f.x<=xs[u.col]+66)
}
function tripletCatch(f){return f.k==='g'&&f.hp-f.res>20&&(fieldHit(f)||blocking(f))}
function projectedCol(sec){return 3+Math.floor(sec/7)%3}

// 推荐站位沿用普通点卡的费用、冷却和占格检查。
const openings=[
 [[[9,3,2],[8,4,2]],[[0,0,0],[1,1,2],[3,4,3]]],
 [[[1,1,2],[11,1,1],[0,0,0],[8,4,2]],[[9,6,2],[3,4,1]]],
 [[[0,0,0],[1,1,2],[3,4,1]],[[9,3,2],[11,2,2],[8,4,2]]],
 [[[9,3,2],[11,2,2],[3,4,3]],[[1,1,1],[0,0,0],[8,4,2]]],
 [[[8,3,2],[9,2,2],[11,1,2]],[[0,0,0],[1,1,3],[3,4,2]]]
];
function suggestions(){
 if(phase!=='plan'||series||focus||carrier)return [];
 return (openings[biome][tacticId()]||[]).filter(([i,col,row])=>
  cd[i]<=time&&atp>=deck[i][1]&&(sel===-1||sel===i)&&!units.some(u=>u.row===row&&u.col===col))
}
