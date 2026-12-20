'use strict';
// 主线关号 11..19。波次按秒数、路号（1 起）、目标代号编写。
const nodeMode=()=>stage>10;
const levelNo=n=>n>10?'2-'+(n-10):'1-'+n;
const originalLanes=ys.slice(),baseNode=[waves[1],tactics[1],openings[1]];
let chapterTab=1,nodePractice=false,nodeState;
const nodeDeck=[0,9,1,2,7,10,11,13,14];
const nodeTypes={
 grain:['颗粒抗原','随淋巴流进入，20 点耐久。让巨噬细胞守住第 5 列附近，或用浆细胞和中和抗体拦截。','淋巴结可接收外周组织携带来的抗原。'],
 jet:['急流颗粒','青色尾迹亮起时快速前进。进入第 5 列附近的缓流区会减速，适合用巨噬细胞接住。','快慢取决于游戏水流，抗原不会主动游泳。'],
 shell:['抗原碎片','40 点耐久。第一次受伤后外壳碎裂，加速 3 秒。用屏障拦下，或点浆细胞抛射补击。','破裂加速是游戏设定，外壳并非 HPV 包膜。'],
 relay:['待呈递信号','在亮紫色标记同路或相邻路放树突状细胞。信使到左侧后点「接应」，附近有辅助 T 可自动接应。','树突状细胞可在 T 细胞区呈递抗原。'],
 apoptotic:['凋亡 B 细胞','蓝色滤泡里亮起 7 秒倒计时。让巨噬细胞进入周围九格完成胞葬。不要用抗体攻击。','生发中心的巨噬细胞能清理凋亡 B 细胞。'],
 complex:['免疫复合物','在蓝色滤泡停留 4 秒。附近的滤泡树突可留存两枚，点它释放补给。也能用普通阵容拦截。','滤泡树突状细胞能保留免疫复合物。']
};
const nodeKeys=Object.keys(nodeTypes);
const nodeNames=['颗粒','急流','碎片','呈递','胞葬','复合物'];
nodeKeys.forEach((k,i)=>shortNames[k]=nodeNames[i]);
const nodeHP={grain:20,jet:20,shell:40,complex:40};
Object.assign(life,nodeHP);
deck.push(['树突状细胞',75,2,'接收本路及相邻两路的紫色信号，派信使前往左侧 T 区。点「接应」或用附近的辅助 T 接收。'],['滤泡树突',100,8,'放在蓝色滤泡或左右相邻格，自动留存上下相邻三路的免疫复合物。最多两枚，点一下每枚换 25 ATP。']);
roles.push('呈递信号','留存复合物');cooldown.push(12,18);period.push(0,0);
const nodeConfig=[
 ['窦口初见',2,175,[9,0,1,2,7,10],[[9,4,0],[0,0,1],[1,1,1]],'点虚线框布阵。巨噬细胞守住金色窦口，浆细胞在后面接漏。',[
 ['接收抗原','2A1 8A2 14A1'],['双入口','1A2 5A1 10A1 14A2 17A1']]],
 ['急流来客',2,175,[9,1,0,2,7,11],[[9,4,0],[1,1,1],[0,0,0]],'青色颗粒会顺流加速，到金色窦口就慢下来。屏障放在它前面。',[
 ['顺流而下','2J2 4A1 5J1 7J1 14A2'],['前后夹击','1A1 2J1 4J1 7J2 10A1 11J1 13A2 16J1']]],
 ['第一封信',4,175,[13,9,0,1,2,11],[[13,3,1],[9,4,1],[0,0,0]],'树突状细胞接上下三路的紫色信号。等信使抵达左端，点亮起的「接应」。',[
 ['向 T 区出发','2R2 5A1 9A3 14J2'],['邻路接力','1J3 4R1 6A2 10A4 13R3 16J1']]],
 ['碎片破裂',4,175,[9,13,11,1,2,7],[[13,3,1],[9,4,1],[11,1,1]],'辅助 T 在左两列可自动接应邻路。红碎片受击会加速，留一次抛射。',[
 ['接应示范','1R1 3S2 7A3 11J4 15R2'],['冲过窦口','1S3 4J2 7R3 9A1 12S4 16A1']]],
 ['滤泡清扫',4,175,[9,13,11,0,2,10],[[9,3,1],[13,4,1],[11,1,1]],'蓝列出现凋亡 B 细胞。让巨噬细胞站在它周围九格内，7 秒内自动清理。',[
 ['胞葬','2B2 4A1 7R2 10J3 14A2'],['上下协防','2A4 5B4 8A3 11R1 15J2'],['分头行动','1R3 3S1 6B1 9A4 12J3 15B4 17A2']]],
 ['六路汇流',6,200,[14,9,0,13,11,2,10],[[14,2,1],[9,4,4],[0,0,2]],'金色滤泡树突守蓝列。复合物在这里停 4 秒，点亮珠换 ATP。紫色信号仍需要橙色树突。',[
 ['停靠滤泡','1C2 4A5 7C1 11A4 15C3'],['双端来信','1J6 4C2 8R2 10A1 14B5 17A3'],['接收与转运','1C3 3J4 6R5 8A1 10C6 13B2 16J5 19A6']]],
 ['内外调位',6,200,[9,13,0,10,11,2,14],[[9,3,1],[13,4,1],[0,0,0]],'本关第一次趋化转移免费。点趋化因子、伙伴、目标空格，把上半区的伙伴调往下半区。',[
 ['向下转移','1B2 3A2 5R1 8J3 12B6 15A4'],['向上接应','1C1 3A5 5R5 8J6 11B1 14A2 17S4'],['来回调位','1A3 3R2 5C5 8B5 10J2 12A1 15R6 17S3 20B2']]],
 ['双重警报',6,200,[9,13,0,10,11,1,14],[[9,3,1],[13,4,4],[0,0,0]],'先在上下半场各布一名巨噬细胞。紫色信号只等 10 秒，来不及就用趋化因子。',[
 ['两处清扫','1A2 3B2 6R5 8B5 10J4 13S1 17C6'],['两路接力','1C1 3R1 5J6 7B3 10S2 12R6 14B6 16A4 19J3'],['高峰','1S4 3A2 4C6 6B1 8R2 10J3 12S5 13B4 16R5 18C2 20J1']]],
 ['淋巴结保卫战',6,200,[9,13,0,10,2,1,14],[[9,3,1],[13,4,1],[0,0,0]],'上半场先接信，下半场补人。用滤泡树突截停复合物。接应与胞葬累计超时三次就会失败。',[
 ['六路封锁','1A2 2A1 4J3 6C5 8R2 9A6 11B5 13S4 16C2 18J1'],['交替支援','1B2 2J5 4R6 5C1 7S3 9A4 11B6 12J2 14R1 16S5 18C4 20J6'],['终场接力','1C2 2S5 3R3 5B1 6J4 8A5 9C6 11S2 12B4 14R5 15J3 17A1 18C4 20B2 21J6 23A3']]]
];
const nodeCode={A:'grain',J:'jet',S:'shell',R:'relay',B:'apoptotic',C:'complex'};
budgets[10]=0; // 1-10 不使用 ATP
for(const [title,n,at,ids,spots,tip,w] of nodeConfig){
 const rounds=w.map(([name,s])=>[name,s.split(' ').map(event=>{
  const [,sec,key,row]=event.match(/^(\d+)([A-Z])(\d)$/);
  if(row>n||!nodeCode[key])throw Error('第二章事件配置错误 '+event);
  return [+sec,+row-1,nodeCode[key],key==='B'?2:key==='R'?5:7]
 })]);
 chapters.push([title,ids,spots,tip,rounds]);budgets.push(at)
}
prizes[11]=13;prizes[14]=14;
function switchLanes(count=5){
 const rows=count===5?originalLanes:Array.from({length:count},(_,j)=>525+(j-(count-1)/2)*(count===6?110:count===4?145:165));
 ys.splice(0,ys.length,...rows)
}
function nodeSelect(){
 chapterTab=2;go('levels')
}
function enterNode(n,practiceMode){
 nodePractice=practiceMode;stage=n;chapterTab=2;biome=1;
 switchLanes(nodeConfig[n-11][1]);
 const [,ids,spots,tip,w]=chapters[n-1];
 waves[1]=w;tactics[1]=[['推荐阵容',ids,tip]];openings[1]=[spots];openPicker()
}
function nodeLevels(){
 bg('m2');shade(.54);plate(105,50,1462,830);
 button(149,91,209,65,'第一章',()=>chapterTab=1,'teal',25);
 button(1314,91,205,65,'主菜单',()=>go('home'),'cream',25);
 txt(c,'第二章   ·   引流淋巴结',837,125,46,'#ffdf8e');
 txt(c,'窦口接收抗原     /     滤泡清理残骸     /     T 区接应信使',836,206,26,'#b7f9e3');
 nodeConfig.forEach(([name,n],i)=>{
  const x=169+i%3*453,y=263+Math.floor(i/3)*147,k=i+11,done=cleared>=k,legal=k<=cleared+1;
  button(x,y,425,88,levelNo(k)+'   '+name,()=>enterNode(k,!legal),done?'teal':legal?'gold':'cream',30);
  const award=prizes[k-1];
  txt(c,n+' 路   ·   '+(done?'已通关':legal?'主线':'练习')+(award?'    /    解锁 '+deck[award][0]:''),x+212,y+116,21,award?'#ffdf80':'#cdf2f1')
 });
 line('主线从 1-10 之后继续。可以提前练习任意关，练习不改存档。',836,741,25,1280,'#fff0cf');
 button(563,775,551,70,'查看本章图鉴',()=>{showBook('levels');tab=3},'teal',27)
}
function nodeSequence(template,random){
 return template.map(([s,r,k,a])=>[k==='grain'||k==='jet'?Math.max(1,s+(random()-.5)*.9):s,r,k,a]).sort((a,b)=>a[0]-b[0])
}
function newNodeState(){
 return {jobs:[],missed:0,delivered:0,eaten:0,stored:0,free:stage===17,flights:[]}
}
const nodeNear=(u,h)=>Math.abs(u.row-h.row)<=1;
function nodeSpawn(row,k){
 nodeState.jobs.push({row,k,at:time,until:time+(k==='relay'?10:7),state:'waiting',x:k==='relay'?xs[5]:xs[2]})
}
function nodeReceive(h){
 h.done=true;nodeState.delivered++;link(xs[0],ys[h.row],'接应成功');if(!sawNodeBonus('relay'))makeCoin(xs[0],ys[h.row])
}
function nodeTap(x,y){
 const h=nodeState.jobs.find(v=>v.state==='arrived'&&!v.done&&Math.abs(x-xs[0])<99&&Math.abs(y-ys[v.row])<54);
 if(h){nodeReceive(h);return true}
 return false
}
function nodeAdvance(){
 const s=nodeState;
 for(const h of s.jobs){
  if(h.done||time-h.at<.85)continue;
  if(h.k==='apoptotic'){
   const u=units.find(v=>v.i===9&&nodeNear(v,h)&&Math.abs(v.col-2)<=1);
   if(u){h.done=true;u.last=time;s.eaten++;link(h.x,ys[h.row],'胞葬完成');if(!sawNodeBonus('eaten'))makeCoin(xs[u.col],ys[u.row]);continue}
  }else if(h.state==='waiting'){
   const u=units.find(v=>v.i===13&&nodeNear(v,h)&&(v.sendAt||0)<=time);
   if(u){h.state='travel';h.start=time;h.until=time+9;u.last=time;u.sendAt=time+3}
  }else if(h.state==='travel'){
   const p=clamp((time-h.start)/3);h.x=lerp(xs[5],xs[0],p);
   if(p===1)h.state='arrived'
  }
  if(h.state==='arrived'){
   const u=units.find(v=>v.i===11&&v.col<2&&nodeNear(v,h));
   if(u){u.last=time;nodeReceive(h);continue}
  }
  if(time>=h.until){
   h.done=true;s.missed++;effect(h.x,ys[h.row],'pop','任务超时','#ffa28d');
   if(s.missed>=3){loss='接应或胞葬超时三次';miss++}
  }
 }
 s.jobs=s.jobs.filter(h=>!h.done);
 s.flights=s.flights.filter(a=>time-a.at<.55)
}
function sawNodeBonus(key){
 const prev=nodeState[key+'At'];nodeState[key+'At']=wave;return prev===wave
}
function nodeKeeper(f){
 return f.k==='complex'&&units.find(v=>v.i===14&&nodeNear(v,f)&&Math.abs(v.col-2)<=1&&(v.stock||0)<2)
}
function nodeSpeed(f){
 if(f.k==='jet')return f.x>xs[4]?2.05:.84;
 if(f.k==='shell')return f.rushUntil>time?2.4:.76;
 if(f.k==='complex'){
  if(f.x<=xs[2]+12&&!f.arrival)f.arrival=time;
  if(f.arrival&&time-f.arrival<4){
   const u=nodeKeeper(f);
   if(u){
    u.stock=(u.stock||0)+1;u.last=time;f.hp=0;nodeState.stored++;
    nodeState.flights.push({at:time,x:f.x,y:ys[f.row],tx:xs[u.col],ty:ys[u.row]});link(f.x,ys[f.row],'已留存')
   }
   return 0
  }
  return 1.12
 }
 return 1
}
function redeemNode(u){
 if(!u.stock)return tell('复合物到达蓝色滤泡时，能在附近留存两枚。');
 const value=u.stock*25;atp+=value;u.stock=0;u.last=time;effect(xs[u.col],ys[u.row],'pop','+'+value+' ATP');return
}
