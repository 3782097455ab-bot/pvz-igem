'use strict';
// 第五章 • 只在转化区试验场替换自由挑战配置。
let cervix=null;
const zoneBase=[waves[4],tactics[4],openings[4]];
const zoneDeck=[0,1,19,20,3,8,9,2,12,6,7,11,4,10,16,17,18,15];
const zoneUnlock=i=>i===19?2:i===20?4:1;
deck.push(
 ['朗格汉斯细胞',50,-8,'每 4 秒扫描本路和相邻两路。红条目标亮起金色标记，交界附近的移动目标停留 1.5 秒。'],
 ['记忆 T 细胞',75,-9,'每 5 秒追击一次。附近九格打 20 点，带金色标记的目标全场追击，打 40 点。']
);
roles.push('三路标记','跨路追击');period.push(4,5);cooldown.push(10,12);
threats.persist=['持续感染灶','两格耐久共 40 点，需两次普通清除。先标记，再由记忆 T 细胞一次处理。'];
threats.cluster=['异常细胞团','20 点耐久。出现 6 秒后在邻路增加一处红格，最多一次。金色标记可阻止扩展。'];
targetRoles.persist=targetRoles.cluster='处理';
Object.assign(shortNames,{persist:'持续灶',cluster:'异常团'});
const zoneNotes={
 19:'朗格汉斯细胞能参与抗原呈递，金色标记是玩法提示。',
 20:'记忆 T 细胞能对再次遇到的抗原作出反应。跨路追击是游戏设定。',
 persist:'长期持续的高危型 HPV 感染会增加癌前病变风险。',
 cluster:'异常细胞不等于癌症。六秒扩展是游戏规则。'
};
const zoneFacts=[
 '宫颈外侧的鳞状上皮与管内的柱状上皮在鳞柱交界相接。',
 '转化区的正常鳞状化生是生理过程。亮线只提示位置。',
 '多数 HPV 感染会自行消退。持续高危型感染需要关注。',
 '皮肤和部分黏膜上皮内的朗格汉斯细胞参与抗原呈递。',
 '交界位置会随年龄等因素变化。游戏把这个过程加快了。',
 '宫颈细胞异常有不同程度，发现异常不代表已经患癌。',
 'HPV 检测与细胞学检查关注的指标不同。',
 '筛查有助于在癌症发生前发现宫颈病变。',
 '疫苗接种和宫颈筛查都是预防宫颈癌的重要措施。'
];
// J 交界感染格，D 持续感染灶，C 异常细胞团，P 单颗，G 三颗团。
const zonePlan=[
 ['交界巡查','亮线每 7 秒换列。效应 T 可在本路调位，点它再点空格。先守第 3 路第 5 列。',225,
 '相接 2J3 4P2 7P4 9J3 12G3 15P1 18P5','跟线 1G2 3J3 6P1 9P4 11J2 14G3 17P5','交汇 1J3 4G4 6P1 9J2 12G5 16P2'],
 ['金色标记','朗格汉斯细胞扫描三路。将它放在第 3 路，可标记第 2 到 4 路，也能让亮线附近的颗粒短暂停下。',225,
 '照面 1J3 3G3 6P2 8P4 10J2 13P5 17G1','停留 1G2 4J3 6P4 9P1 11J2 14G3 17P5 20P2','拦截 1P4 3J2 5G3 9J3 12G5 15P1 18P2'],
 ['两次接触','持续感染灶有两格耐久。将效应 T 放在同路第 5 列，可连打两次。第 2 路也要预留 50 ATP。',250,
 '反复 1D3 3P2 5G4 9P5 11J2 14G3 18P1','双防 1P5 3D2 5G1 8P2 10D3 13P4 16G3 20P1','再遇 1D3 4P4 6G5 9J2 12G3 14P1 17D2'],
 ['追踪接力','让朗格汉斯细胞标记红格，记忆 T 细胞可以跨越整张地图追击，标记命中打 40 点。',250,
 '联络 1D2 3G4 6P1 8J4 11P5 14G3 16D3 19P2','接力 1G3 2D4 5P2 8D2 10P5 13G1 15J3 19P4','接应 1D2 3G5 6J4 8P3 11G2 13D3 17P1 20P4'],
 ['两翼轮值','第 2 和第 4 路各放一名朗格汉斯细胞就能扫描五路。先留 50 ATP 补第 4 路。',275,
 '两翼 1D1 3P2 5G3 8P4 12J5 14P1 16G5 19J3','回环 1G4 3D5 5P1 7P3 10D1 12G2 14P5 18J4 21P1','接替 1J1 3G4 6D5 8P2 11G3 13P1 15D2 18P5 21P3'],
 ['分支预警','先补第 4 路的朗格汉斯细胞，照顾第 5 路。异常团 6 秒后扩展，标记可阻止，来不及就点 NK。',275,
 '初现 1C2 3G3 5P5 8D3 10P1 12P4 15C5 18P2 21P4','边缘 1P4 3C5 5G2 8J1 10P3 13G5 15C3 18P1 21D2','多点 1C1 3G4 6D5 8P2 10G1 13C3 16P4 19J2 22P5'],
 ['交界复查','两处红格会在短时间内连续出现。第二名记忆 T 或提前布置的效应 T 能分担追击。',275,
 '复查 1D1 4G3 7C2 10P5 13P4 16P2 19D5 22P1 25J3','并行 1C4 4P2 7G3 10D1 13P5 16P4 19D3 22J5 25P2','分流 1P1 4C2 7G3 10D4 13P5 16P2 19C1 22P4 25J5'],
 ['双线告急','固定红格和移动颗粒同时到达。留 NK 处理漏掉的红格，浆细胞可手动抛射。',300,
 '闪现 1C1 4G3 7D3 10P2 13P5 16P1 19G4 22C5 25J2','轮转 1P5 4C4 7P1 10D2 13G3 16P4 19D5 22P1 25C3','汇流 1D2 4C4 7P1 10P5 13P2 16G4 19D3 22C5 25P3'],
 ['转化区守望','两侧标记、中间追击。红格密集时把第二名记忆 T 放在第 4 路第 5 列，留意两翼。',300,
 '首轮 1D3 4G3 7C1 10P4 13P2 16P5 19C5 22J3 25P1','轮值 1C4 4P1 7D2 10P3 13P5 16G4 19C1 22J5 25P2','共同防线 1D3 4C1 7G4 10P5 13P2 16J5 19P3 22C4 25G3']
].map(([name,tip,atp,...lines],j)=>{
 const n=j+1,rounds=lines.map(l=>{
  const [label,...list]=l.split(' ');
  return [label,list.map(a=>{
   const [,sec,k,row]=a.match(/^(\d+)([JDCGP])(\d)$/);
   return [+sec,row-1,({P:'p',G:'g',D:'persist',C:'cluster',J:'special'})[k]]
  })]
 });
 finale(rounds,5,4);
 const ids=[0,1,9,2,3,12,n>=2?19:6,n>=4?20:8];
 const spots=[[0,0,0],[9,2,2],[n>=4?20:3,4,2]];
 if(n>=2)spots.push([19,1,n>=5?1:2]);
 return {n,name,tip,atp,ids,spots,rounds}
});
function closeZone(){
 if(cervix){[waves[4],tactics[4],openings[4]]=zoneBase;cervix=null}
}
function zoneMenu(){closeVoice();closeCrypt();closeZone();go('zone')}
function enterZone(n){
 closeVoice();closeCrypt();closeZone();switchLanes();stage=0;biome=4;nodePractice=false;
 cervix=zonePlan[n-1];waves[4]=cervix.rounds;tactics[4]=[['推荐阵容',cervix.ids,cervix.tip]];openings[4]=[cervix.spots];openPicker()
}
function zoneAction(u){
 const scan=u.i===19;
 const near=f=>Math.abs(u.row-f.row)<=1;
 if(scan){
  const targets=foes.filter(f=>f.hp&&near(f)&&(f.k==='t'?!f.mark:Math.abs(xs[joint()]-f.x)<205));
  if(!targets.length)return;
  for(const f of targets){
   if(f.k==='t')f.mark=true;else f.held=time+1.5;
   effect(f.x,ys[f.row],'pop',f.mark?'标记':'停留','#ffeb8c')
  }
 }else{
  const f=foes.filter(f=>f.k==='t'&&f.hp>f.res&&(f.mark||near(f)&&Math.abs(u.col-f.col)<=1))
    .sort((a,b)=>a.deadline-b.deadline)[0];
  if(!f)return;
  shoot(f,xs[u.col],ys[u.row],'trace')
 }
 u.last=time;u.interval=period[u.i]*(nearbyHelper(u)?2/3:1);u.due=time+u.interval
}
function zoneSpread(){
 for(const f of foes){
  if(!f.hp||f.kind!=='cluster'||f.mark||f.spread||time-f.born<6)continue;
  f.spread=true;
  const row=f.row+(f.row<2?1:-1);
  spawn(row,'t',f.col);effect(f.x,ys[row],'pop','新增红格','#ffac84')
 }
}
function zoneLevels(){
 bg('m5');shade(.58);plate(74,42,1524,850);
 button(118,83,195,60,'第四章',voiceMenu,'cream',24);
 button(1354,83,193,60,'主菜单',()=>go('home'),'cream',24);
 title('第五章  ·  宫颈转化区',836,114,49);
 line('亮线提示鳞柱交界的位置，正常化生无需攻击。只处理红条目标并拦截移动颗粒。',836,186,25,1370,'#bffff4');
 for(const d of zonePlan){
  const i=d.n-1,x=123+i%3*482,y=228+Math.floor(i/3)*140;
  let done=false;try{done=localStorage.getItem('epiwatch.zone.'+d.n)==='1'}catch{}
  button(x,y,454,79,'5-'+d.n+'    '+d.name,()=>enterZone(d.n),done?'teal':[1,4,6].includes(d.n)?'gold':'cream',31);
  line((done?'已通过  ·  ':'')+['移动交界','新卡 · 朗格汉斯细胞','持续感染灶','新卡 · 记忆 T 细胞','跨路扫描','异常细胞团','连续红条','两翼增援','综合挑战'][i],x+227,y+106,23,434,'#ffecbf')
 }
 for(const [j,k] of [19,20,'persist','cluster'].entries()){
  const x=119+j*361,over=zone(x,666,348,132,()=>{showBook('zone');tab=j<2?0:1;detail=j<2?bookCards.indexOf(k):bookEnemies().indexOf(k)});
  panel(c,x,666,348,132,24,over?'#215974':'#0a3042',j<2?'#74e3d7':'#f8ae89',3);
  zoneArt(k,x+68,729,119,animTime,(animTime+j)%3);
  line(j<2?deck[k][0]:threats[k][0],x+230,708,25,206,'#fff2cf');
  line(['标记相邻三路','追击金色标记','两格耐久','六秒后扩展'][j],x+230,757,21,200,'#a3ebef')
 }
 let won=false;try{won=localStorage.getItem('epiwatch.zone.10')==='1'}catch{}
 button(121,815,476,53,'HPV 大魔王   ·   查看图鉴',()=>kingBook(),'teal',23);
 button(620,815,919,53,'5-10    无声的最后一格'+(won?'   ·   已通过':''),openKing,'gold',26)
}
function zoneArt(id,x,y,w,t,age=10){
 const pulse=Math.sin(Math.PI*clamp(age/.72)),wave=Math.sin(t*4+x*.005),ink='#321834';
 c.save();c.translate(x,y);c.scale(w/150,w/150);c.lineJoin='round';c.lineCap='round';
 oval(c,0,54,51,9,'#37153546');c.translate(0,wave*3-pulse*7);
 function ball(a,b,r,color,shade){
  const g=c.createRadialGradient(a-r*.28,b-r*.45,2,a,b,r);g.addColorStop(0,color);g.addColorStop(1,shade);
  oval(c,a,b,r,r,g);ring(c,a,b,r,ink,3.7);oval(c,a-r*.28,b-r*.53,.24*r,.115*r,'#fffbeaef')
 }
 function face(a,b,bad){
  c.save();c.translate(a,b);
  for(const d of [-1,1]){
   const e=d*15;
   if(t%3.3>3.14||bad&&age<.23){c.beginPath();c.moveTo(e-6,2);c.lineTo(e+6,2);c.strokeStyle=ink;c.lineWidth=4;c.stroke()}
   else{oval(c,e,0,6,9,ink);oval(c,e-2,-3,2.4,3,'white')}
   if(bad){c.beginPath();c.moveTo(d*6,-6);c.lineTo(d*23,-14);c.strokeStyle=ink;c.lineWidth=5;c.stroke()}
   oval(c,d*23,10,6,3,'#fa6f90')
  }
  if(pulse>.5)oval(c,0,12,6,6,ink);
  else{c.beginPath();c.moveTo(-7,11);c.quadraticCurveTo(0,bad?2:23,7,11);c.strokeStyle=ink;c.lineWidth=4;c.stroke()}
  c.restore()
 }
 if(id===19){
  for(let j=0;j<7;j++){
   const a=j*TAU/7+.16*wave,r=53+8*pulse+4*Math.cos(j+t*5);
   c.save();c.rotate(a);
   for(const [width,color] of [[18,ink],[11,'#ecad3b']]){
    c.beginPath();c.moveTo(27,0);c.quadraticCurveTo(42,9*wave,r,0);c.lineWidth=width;c.strokeStyle=color;c.stroke()
   }
   ball(r,0,9,'#fff8b6','#ffc044');c.restore()
  }
  ball(0,0,39,'#fff7a6','#efa037');face(4,-1,false);
  if(pulse>.1)ring(c,0,0,58+12*pulse,'#fff5a2',3)
 }else if(id===20){
  c.translate(10*pulse,0);c.rotate(-.09+.08*wave);
  for(const d of [-1,1]){
   c.save();c.scale(1,d);const wing=new Path2D('M-18 -5 L-66 -34 Q-57 -1 -24 11Z');
   c.fillStyle='#63e5fc';c.fill(wing);c.lineWidth=4;c.strokeStyle=ink;c.stroke(wing);c.restore()
  }
  ball(0,0,46,'#b1f5ff','#2970bf');ball(-23,-26,18,'#b4a6ff','#7055c4');
  ball(-31,28,12,'#8efcf4','#4884ce');ball(39+pulse*15,19,13,'#91ffff','#2785d3');face(9,-3,false);
  const star=new Path2D('M10 -47 L15 -38 L25 -37 L18 -29 L19 -19 L10 -24 L1 -19 L2 -29 L-5 -37 L5 -38 Z');
  c.fillStyle='#ffe374';c.fill(star);c.strokeStyle=ink;c.lineWidth=3;c.stroke(star)
 }else if(id==='persist'){
  c.rotate(wave*.1);
  for(let j=0;j<8;j++){
   const a=j*TAU/8;ball(44*Math.cos(a),41*Math.sin(a),14+2*Math.cos(t*3+j),'#ffa3bd','#bd2876')
  }
  ball(0,0,43,'#fa95c8','#843193');ring(c,0,0,37,'#ffcf98',3);face(-5,0,true)
 }else{
  for(let j=0;j<3;j++){
   const a=j*TAU/3-1.5;ball(34*Math.cos(a),29*Math.sin(a),27+wave*3,'#ffbe84','#bb354d');
   oval(c,37*Math.cos(a),32*Math.sin(a),12,15,'#862554')
  }
  ball(0,7,36,'#ffa37c','#de4844');face(-2,6,true)
 }
 c.restore()
}
