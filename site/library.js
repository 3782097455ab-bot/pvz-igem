'use strict';
const threats={
 p:['HPV 小病毒','20 点耐久。浆细胞直射两发，或用一次抛射或中和抗体。'],
 g:['三颗团','45 点耐久，直射五发。先用上皮屏障或黏膜 IgA 控制，再让巨噬细胞一口吞下。'],
 rupture:['凋亡细胞','巨噬细胞可在周围九格自动完成胞葬。4 秒后破膜，冲击只移除左侧首位伙伴，屏障也能挡。'],
 t:['感染格','留在原地，红条倒计时结束会失守。效应 T 守横向三格，驻留 T 守纵向三格。'],
 f:['末波旗手','30 点耐久。横幅消失后率先入场，随后多路出现小病毒。守住旗手这一路时，别忘了检查两翼。']
};
species.forEach((key,i)=>threats[key]=[terrain[i][1],terrain[i][2]]);
const enemies=Object.keys(threats);
const toolBook=[['吞噬清理','点工具，再点已部署的单位或碎屑。开战前退还费用并重置该卡，战斗中移除不退。'],['FBH 小医生','每路只有一次机会。移动目标冲到最左侧时，医生自动跑过本路清场，不能阻止感染格超时。'],['ATP','点击掉落的金色能量球，每枚获得 25 ATP。线粒体需要放入战场，才会定时产出 ATP。']];
const imageFrame=()=>[0,0,1,2,2,0][Math.floor(animTime*2.7)%6];
function foePic(k,x,y,w,animated=true){
 if(k==='king')return kingArt(x,y,w,animated?animTime:0);
 if(k==='persist'||k==='cluster')return zoneArt(k,x,y,w,animated?animTime:0);
 if(k==='plug'||k==='pap')return airArt(k,x,y,w,animated?animTime:0);
 if(k==='film')return filmArt(x,y,w,animated?animTime:0);
 if(k==='strep')return cryptPortrait(k,x,y,w,animated?animTime:0,animated?animTime%4:10);
 if(nodeTypes[k])return nodeArt(k,x,y,w,animated?animTime:0,animated?'demo':'idle');
 const f=animated?imageFrame():0;
 if(k==='rupture')dyingCell(x,y,w,animated?animTime:0);
 else if(k==='g')packArt(x,y,w,3,animated?animTime:0);
 else if(k==='t')pic(c,'tile',x,y,w,w*.7);
 else if(k==='p')raw(c,13,x,y,w,animated?virusPose(animTime):0);
 else if(k==='f')raw(c,14,x,y,w,f);
 else pic(c,k,x,y,w,w,0,f)
}
function showBook(from){backPage=from;detail=0;tab=0;go('book')}
function showItem(group,id,x,y,w,motion){
 if(group===0){
  if(id>=19)return zoneArt(id,x,y,motion?248:w,motion?animTime:0,motion?(animTime-entered)%2.9:10);
  if(id>=17)return airArt(id,x,y,motion?245:w,motion?animTime:0,motion?(animTime-entered)%3:10);
  if(id>=15)return cryptPortrait(id,x,y,motion?248:w,motion?animTime:0,motion?(animTime-entered)%2.9:10);
  if(motion&&buddies[id]){fieldArt(c,id,x,y,261,animTime-entered);return}
  const n=deck[id][2];
  if(motion&&n>=0){const q=(animTime-entered)%3.1;actor(c,n,x,y,animTime,q<1.25?'act':'idle',Math.min(1,q/1.25),Math.min(1.68,w/180))}
  else portrait(id,x,y,w,motion?imageFrame():0)
 }else if(group===1){const t=animTime-entered;foePic(id,x+(motion&&id!=='t'?12*Math.sin(t*2):0),y+(motion&&id!=='t'?6*Math.sin(t*4):0),motion?250:w,motion)}
 else if(id===0)portrait(5,x,y,w,motion?imageFrame():0);
 else if(id===1)pic(c,'doctor',x,y,w,w,0,motion?imageFrame():0);
 else toolMotion(id,x,y,w,motion)
}
const bookCards=[...order,13,14,15,16,17,18,19,20];
const bookEnemies=()=>[...enemies,...nodeKeys,'strep','film','plug','pap','persist','cluster','king'];
let pickPage=0;
const targetRoles={grain:'接收',jet:'接收',shell:'接收',complex:'留存',relay:'接应',apoptotic:'胞葬',rupture:'胞葬',t:'处理',junction:'处理'};
function book(){
 bg('book');
 txt(c,'微 观 图 鉴',445,108,49,'#763419');
 ['出战卡','敌人与任务','工具'].forEach((s,j)=>button(118+j*223,158,206,62,s,()=>{tab=j;detail=0;entered=animTime},j===tab?'teal':'cream',28));
 const list=[bookCards,bookEnemies(),[0,1,2,3,4]][tab],id=list[detail];
 const name=k=>tab===0?deck[k][0]:tab===1?(nodeTypes[k]||threats[k])[0]:toolBook[k][0];
 const cervical=tab===0?id>=19:tab===1&&['persist','cluster','king'].includes(id);
 const airway=tab===0?id>=17&&id<=18:tab===1&&['plug','pap'].includes(id);
 const local=tab===0?id>=15&&id<17:tab===1&&(id==='strep'||id==='film');
 const node=tab===0?id===13||id===14:tab===1&&!!nodeTypes[id];
 const pages=Math.ceil(list.length/12),sheet=Math.floor(detail/12),start=sheet*12;
 if(list.length>12){
  const turn=step=>()=>{detail=((sheet+step+pages)%pages)*12;entered=animTime};
  button(122,742,208,63,'上一页',turn(-1),'cream',24);
  line((sheet+1)+' / '+pages,445,773,27,166,'#723415');
  button(556,742,208,63,'下一页',turn(1),'teal',24)
 }
 list.slice(start,start+12).forEach((k,offset)=>{
  const j=start+offset,cw=153;
  const x=115+offset%4*167,y=239+Math.floor(offset/4)*158,selected=detail===j;
  const over=zone(x,y,cw,139,()=>{detail=j;entered=animTime});
  const role=tab===1&&targetRoles[k],tone=role?'#18625e':'#67391a';
  const colors=selected?['#b8ffe8','#71ddc4']:role?['#f3fcf8','#c6e8db']:['#fff9db','#fed899'];
  panel(c,x,y,cw,139,17,grad(y,139,...colors),over?'#ff7534':selected?'#127568':role?'#3e9285':'#aa6834',selected?6:3);
  showItem(tab,k,x+cw/2,y+49,tab===0&&buddies[k]?92:103,false);
  txt(c,name(k),x+cw/2,y+110,Math.min(22,Math.floor((cw-9)/name(k).length)),tone);
  if(role){panel(c,x+3,y+4,47,24,9,'#116b6a');txt(c,role,x+26,y+16,16,'#fff9ce')}
  if(tab===0&&!owned(k)){panel(c,x+4,y+4,47,24,9,'#734334');txt(c,levelNo(prizes.indexOf(k)+1),x+27,y+16,16,'#fff9ce')}
 });
 txt(c,name(id),1240,116,45,'#723415');
 c.save();c.beginPath();c.roundRect(920,174,622,301,26);c.clip();
 const m=cervical?4:airway?3:node?1:local||tab===2&&id>=3?2:tab===1&&species.includes(id)?species.indexOf(id):0;
 c.drawImage(imgs[grounds[m]],920,174,622,350);c.fillStyle='#fff0c73d';c.fillRect(920,174,622,301);
 showItem(tab,id,1231,320,309,true);c.restore();panel(c,920,174,622,301,26,'#0000','#9d562c',5);
 const attr=tab===0?roles[id]+'   ·   '+deck[id][1]+' ATP   ·   冷却 '+cooldown[id]+' 秒':node?'引流淋巴结   ·   '+targetRoles[id]+'任务':tab===1?id==='king'?'5-10   ·   无声的最后一格':cervical?'宫颈转化区   ·   固定目标':airway?'喉部声带   ·   '+(id==='pap'?'固定病灶':'气道阻塞'):local?id==='film'?'腭扁桃体隐窝   ·   后排干扰':'腭扁桃体隐窝   ·   细菌':(species.includes(id)?maps[m]+'  ·  '+(targetRoles[id]||'拦截'):(targetRoles[id]||'通用敌人')):id>=3?'第三章试验场   ·   战场工具':'战场工具';
 line(node&&tab===0?'第二章   ·   '+attr:attr,1231,521,28,635,'#964128');
 const note=cervical?zoneNotes[id]:airway?voiceNotes[id]:id==='film'?'扁桃体隐窝可见细菌生物膜，遮路和一击清除是游戏设定。':local?(id===15?'口腔中的黏蛋白能帮助聚集部分微生物。':id===16?'中性粒细胞能吞噬细菌，群攻为游戏演示。':'A 群链球菌能引起咽炎，与 HPV 是不同病原体。'):node?nodeTypes[id]?.[2]||(id===13?'树突状细胞可将抗原信息呈递给 T 细胞。':'滤泡树突与迁移性树突状细胞分工不同。'):tab===0?({2:'中和抗体能阻止游离颗粒进入细胞。',4:'Ⅰ 型干扰素让邻近细胞进入抗病毒状态。',6:'分泌型 IgA 在黏膜表面帮助阻挡病原体。',7:'上皮细胞彼此紧密排列，共同形成屏障。',9:'巨噬细胞还能清理凋亡细胞，称为胞葬。'})[id]:tab===1?({rupture:'胞葬可清理凋亡细胞。直线冲击是游戏想象。',p:'HPV 有蛋白质衣壳，没有脂质包膜。',flakes:'表皮脱屑可伴随病毒颗粒释放。',lobber:'引流淋巴结接收抗原，投球是游戏演出。',fork:'扁桃体隐窝是上皮向内凹陷的结构。',rush:'声带振动帮助发声，病毒不会随节拍冲刺。',junction:'宫颈转化区正常也存在，交界本身无需消灭。'})[id]:null;
 para(tab===0?deck[id][3]:node?nodeTypes[id][1]:tab===1?threats[id][1]:toolBook[id][1],925,577,24,614,'#183e45',1.33);
 if(tab===0&&id===14)line('全称  ·  滤泡树突状细胞',1231,658,21,610,'#0f575b');
 if(note)line('生物学  ·  '+note,1226,706,22,614,'#854222');
 const status=id==='king'?'第五章终章   ·   八幕挑战':tab===0?cervical?'试验场 5-'+zoneUnlock(id)+' 起可用':airway?'试验场 4-'+voiceUnlock(id)+' 起可用':local?'试验场 3-'+(id===15?3:6)+' 起可用':owned(id)?'主线已解锁':'通过 '+levelNo(prizes.indexOf(id)+1)+' 后解锁':tab===1?'绿签标明任务类型':'点击左页切换';
 line(status,1075,782,24,340,'#1d705e');
 button(1319,739,213,71,'返回',()=>go(backPage),'teal')
}
function rules(){
 bg('book');
 const sections=[
 ['部署与能量',[
 ['01   选好出战卡','从左边选卡，翻页保留阵容。点顶部卡槽可移出。右侧展示敌人与任务，点头像查看对策，也可以直接选推荐阵容。'],
 ['02   先布阵再开战','点卡后点空格。虚线框可直接部署，照常消耗 ATP。开战前每张卡只能放一次，吞噬清理可退回费用。'],
 ['03   补充 ATP','点击金色小球，每枚补充 25 ATP。线粒体占一格，每 9 秒生产一枚。卡牌数字归零后才能再次使用。']]],
 ['守住防线',[
 ['04   认准目标','浆细胞直射 10 点，点击抛射 20 点。小病毒耐久 20，三颗团 45。出现红条感染格时，让效应 T 守住同路，或让驻留 T 守同列。'],
 ['05   留意左侧和红条','每路的 FBH 小医生只能自动救场一次。该路再次被突破，或感染格倒计时结束，本关失败。'],
 ['06   清场与奖励','波间补给 25 ATP，留 5 秒补阵。末波横幅出现后，旗手先到，小病毒随后从多路进场。首通自动保存进度。']]]
 ];
 sections.forEach(([h,list],i)=>{
  const x=128+i*790;txt(c,h,x+308,119,44,'#783514');
  list.forEach(([k,v],j)=>{line(k,x,210+j*178,29,610,'#157568','left');para(v,x,259+j*178,24,603,'#4f3425',1.43)})
 });
 line('角色能力和组织场景均为游戏化演示，不代表真实治疗效果。',447,788,21,650,'#7a4723');
 button(975,739,258,71,'返回主菜单',()=>go('home'),'cream');button(1264,739,258,71,'开始游戏',()=>cleared>=10?nodeSelect():launchStage(cleared+1),'teal')
}
function deckKey(){if(cervix)return 'epiwatch.draft5.'+cervix.n;if(larynx)return 'epiwatch.draft4.'+larynx.n;if(crypt)return 'epiwatch.draft3.'+crypt.n;return 'epiwatch.08.'+(stage?'stage'+stage:'map'+biome)}
function openPicker(){
 pickPage=0;
 let saved;
 try{saved=JSON.parse(localStorage.getItem(deckKey()))}catch{}
 picks=Array.isArray(saved)&&saved.length===slots()&&new Set(saved).size===slots()&&saved.every(i=>(cervix?zoneDeck:larynx?voiceDeck:crypt?cryptRoster:nodeMode()?nodeDeck:order).includes(i)&&usable(i))?saved:stage?[]:[...tactics[biome][0][1]];
 pickNote='';hover=-1;viewKind=null;go('pick')
}
function confirmDeck(){
 if(picks.length!==slots())pickNote='还需选择 '+(slots()-picks.length)+' 张卡。';
 else if(nodeMode()&&stage>=13&&!picks.includes(13))pickNote='本关有呈递任务，请带树突状细胞。';
 else if(nodeMode()&&stage>=15&&!picks.includes(9))pickNote='本关有胞葬任务，请带巨噬细胞。';
 else if(needT()&&!picks.some(i=>[3,8,12,20].includes(i)))pickNote='请带一张能处理感染格的卡，例如效应 T。';
 else if(!picks.some(i=>[1,2,9,16,17,18].includes(i)))pickNote='请带一张能对付移动颗粒的卡，例如浆细胞。';
 else{
  try{localStorage.setItem(deckKey(),JSON.stringify(picks))}catch{localOK=false}
  reset();go('battle')
 }
}
function toggle(i){
 hover=i;pickNote='';viewKind=null;
 if(!usable(i)){pickNote=cervix?'第五章 5-'+zoneUnlock(i)+' 起可用。':larynx?'第四章 4-'+voiceUnlock(i)+' 起可用。':crypt?'试验场 3-'+(i===15?3:6)+' 起可用。':'通过 '+levelNo(prizes.indexOf(i)+1)+' 后解锁。';return}
 if(picks.includes(i))picks=picks.filter(v=>v!==i);
 else if(picks.length>=slots())pickNote='卡槽已满，点击上方卡牌先移出一张。';
 else picks.push(i)
}
function picker(){
 bg(grounds[biome]);shade(.16);
 plate(16,12,1640,159);
 pic(c,'atp',97,60,65);txt(c,String(startingATP()),97,122,36,'#ffedb9');
 const step=Math.min(168,(stage>cleared&&prizes[stage-1]!=null?706:1068)/slots());
 for(let j=0;j<slots();j++){
  const i=picks[j],x=186+step*j,m=x+(step-11)/2;
  const over=i!=null&&zone(x,29,step-11,126,()=>toggle(i));
  panel(c,x,29,step-11,126,16,i==null?'#092c40':over?'#ffc795':'#ffedc2',over?'#ff7844':'#0a2e3b',4);
  if(i==null){txt(c,'+',m,93,40,'#528999');continue}
  const size=Math.min(98,step-15),name=deck[i][0];
  portrait(i,m,71,size);txt(c,name,m,131,Math.min(22,Math.floor((step-15)/name.length)),'#143e46')
 }
 if(stage>cleared&&prizes[stage-1]!=null){
  const id=prizes[stage-1];panel(c,907,34,326,113,25,'#0a394b','#417d82',3);
  portrait(id,973,89,109,imageFrame());line(nodePractice?'伙伴预览':'首通解锁',1124,69,21,174,'#90e6d2');line(deck[id][0],1124,108,26,176,'#ffde86');
  zone(907,34,326,113,()=>{showBook('pick');detail=bookCards.indexOf(id)})
 }
 button(1266,51,174,72,'选择关卡',()=>cervix?zoneMenu():larynx?voiceMenu():crypt?cryptMenu():go('levels'),'teal',25);
 button(1458,51,153,72,'主菜单',()=>go('home'),'cream',26);
 plate(16,190,966,723);
 txt(c,'选择出战卡    '+picks.length+' / '+slots(),243,242,34,'#ffefce');
 button(539,214,170,52,'清空',()=>{picks=[];pickNote='';hover=-1},'navy',22);
 button(736,214,210,52,'查看图鉴',()=>showBook('pick'),'cream',23);
 if(nodeMode()){
  panel(c,281,620,657,143,19,'#093b4b','#79d4c3',3);
  line(nodeConfig[stage-11][1]+' 路  ·  '+(nodePractice?'练习':'主线')+'  ·  病毒为演练，绿签标明任务',313,649,24,607,'#ffdf8b','left');
  para(chapters[stage-1][3],312,691,22,595,'#d5fff3',1.35)
 }
 let mouse=-1;
 const roster=cervix?zoneDeck:larynx?voiceDeck:crypt?cryptRoster:nodeMode()?nodeDeck:order;
 if(roster.length>12)button(281,803,206,69,pickPage?'上一页  2/2':'下一页  1/2',()=>{pickPage=1-pickPage;hover=-1;pickNote='';viewKind=null},'cream',22);
 roster.slice(pickPage*12,pickPage*12+12).forEach((i,j)=>{
  const cols=4,x=46+j%cols*229,y=290+Math.floor(j/cols)*159,on=picks.includes(i),free=usable(i);
  const over=zone(x,y,214,148,()=>toggle(i));
  if(over)mouse=i;
  c.save();
  panel(c,x,y,214,148,16,grad(y,147,...(!free?['#698990','#446773']:on?['#d2ffeb','#72dac2']:['#fff6d3','#ffdd9f'])),over?'#ffb940':on?'#34ffd3':'#092334',over||on?5:3);
  if(!free)c.globalAlpha=.5;
  portrait(i,x+110,y+46,i===2?87:buddies[i]?95:102);c.globalAlpha=1;
  if(free){pic(c,'atp',x+20,y+23,26);txt(c,''+deck[i][1],x+46,y+24,20,'#4a3426')}
  if(on){oval(c,x+188,y+24,17,17,'#0a7966');txt(c,''+(picks.indexOf(i)+1),x+188,y+25,20,'white')}
  txt(c,deck[i][0],x+107,y+101,24,free?'#163c45':'#deebef');
  txt(c,free?(nodeMode()?({9:'近战 / 胞葬',11:'接应 / 加速'}[i]||roles[i]):roles[i])+' · '+cooldown[i]+'s':cervix?'5-'+zoneUnlock(i)+' 起可用':larynx?'4-'+voiceUnlock(i)+' 起可用':crypt?'3-'+(i===15?3:6)+' 起可用':'通过 '+levelNo(prizes.indexOf(i)+1)+' 解锁',x+107,y+130,18,free?'#594132':'#ffefcc');c.restore()
 });
 if(crypt&&pickPage){
  panel(c,777,613,172,142,18,'#0e3e50','#79d4c3',3);
  line(crypt.n<4?'单岔口':'双岔口',863,643,23,153,'#ffdb88');
  line(crypt.n<4?'第 4 列换路':crypt.n<8?'6 列转 · 4 列回':'波间换位',863,685,21,163,'#cffff0');
  line(crypt.n<4?'看箭头布阵':'青色回原路',863,725,19,157,'#ffedc9')
 }
 const t=tactics[biome];
 t.forEach(([name],k)=>button(51+k*222,803,208,69,name,()=>{preset(k);hover=-1;viewKind=null},tacticId()===k?'teal':'cream',25));
 button(521,803,422,69,'确认阵容',confirmDeck,'gold',31);
 panel(c,1008,196,633,84,24,'#102e43ec','#ffdb84',4);
 line(label()+'   ·   敌人与任务',1324,238,30,581,'#fff3cf');
 const all=waves[biome].flatMap(([,events])=>events.map(e=>e[2]==='special'?species[biome]:e[2]));
 const targets=[...new Set(all)];
 const cols=targets.length>6?3:2,rows=Math.ceil(targets.length/cols);
 const gap=rows>=4?114:rows===3?150:206;
 targets.forEach((k,j)=>{
  const r=Math.floor(j/cols),n=Math.min(cols,targets.length-r*cols);
  const x=1324+(j%cols-(n-1)/2)*(cols===3?211:304),y=492+(r-(rows-1)/2)*gap;
  const w=rows>=4?96:rows===3?134:195,offset=gap*.31;
  const over=zone(x-97,y-gap*.44,194,gap-2,()=>{viewKind=k;pickNote='';hover=-1});
  const role=targetRoles[k];
  if(over||k===viewKind)ring(c,x,y,w*.41,'#fff1ad',5);
  oval(c,x,y+offset-6,w*.35,7,'#3016285a');foePic(k,x,y+Math.sin(3*animTime+j)*3,w);
  panel(c,x-96,y+offset,192,32,15,k===viewKind?'#9c3e49':role?'#106461':'#20394f',over?'#fff2a0':'#12283a',2);
  line((role?role+' · ':'')+(nodeTypes[k]||threats[k])[0],x,y+offset+16,20,178,'#fff9df')
 });
 if(rows===1)txt(c,'点击头像查看应对方法',1321,691,25,'#fff9db',6);
 const f=mouse>=0?mouse:hover;
 plate(1008,756,632,157);
 const heading=pickNote?'选卡提示':mouse<0&&viewKind?(nodeTypes[viewKind]||threats[viewKind])[0]:f>=0?deck[f][0]:'本关提示';
 const msg=pickNote||(mouse<0&&viewKind?(nodeTypes[viewKind]||threats[viewKind])[1]:f>=0?(nodeMode()&&f===11?'放在最左两列，自动接应本路和相邻路信使，同时加速相邻伙伴。':nodeMode()&&f===9?'近战 20 点。放在第 2 至 4 列可清理本路和上下邻路的凋亡 B 细胞。':deck[f][3]):picks.length===0?'点左侧卡牌加入上方卡槽，也可以点「推荐阵容」一键选好。':planTip());
 line(heading,1040,789,25,515,'#ffdc7b','left');para(msg,1040,828,21,571,'#fff8de',1.28)
}
