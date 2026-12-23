'use strict';
let turnFx=null,lesson,guideNo,spread=0;
function flipPage(change,dir=1,slide=false){
 const copy=document.createElement('canvas');
 copy.width=1672;copy.height=941;
 copy.getContext('2d').drawImage(c.canvas,0,0);
 turnFx={copy,dir,slide,start:animTime};
 change()
}
function drawTurn(){
 if(!turnFx)return;
 const {copy,dir,slide,start}=turnFx,q=clamp((animTime-start)/(slide?.64:.44));
 if(q>=1||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){turnFx=null;return}
 zones=[];
 const p=q*q*(3-2*q),x=1672*(1-p);
 if(slide){c.drawImage(copy,x-1672,0);return}
 c.save();
 if(dir<0){c.translate(1672,0);c.scale(-1,1)}
 c.beginPath();c.rect(0,0,x,941);c.clip();
 if(dir<0){c.translate(1672,0);c.scale(-1,1)}
 c.drawImage(copy,0,0);c.restore();
 c.save();if(dir<0){c.translate(1672,0);c.scale(-1,1)}
 const w=114*Math.sin(p*PI),g=c.createLinearGradient(x-w,0,x+44,0);
 ['#783a0d00','#a9622a99','#ffdfa1','#fff6d3','#5330159e','#32160300'].forEach((v,i)=>g.addColorStop(i/5,v));
 c.fillStyle=g;c.fillRect(x-w,46,w+44,845);c.restore()
}
function beginLesson(){lesson={step:0,t:0};go('tutorial')}
function lessonTick(dt){if(lesson.step===3&&(lesson.t+=dt)>=2.1)lesson.step=4}
function lessonScene(){
 const {step:s,t}=lesson;
 bg(grounds[0]);shade(.33);
 const start=()=>flipPage(()=>launchStage(1),1,true);
 const hint=[
 ['ATP 是细胞传递能量的分子。在这里，点金色小球就能收集 25 ATP。','Cells use ATP to transfer energy. Tap the gold orb to collect 25 ATP.'],
 ['凑够 75 ATP 了！点击左侧的浆细胞卡。','You have 75 ATP. Select the plasma cell card on the left.'],
 ['再点发光的空格，把浆细胞放在小病毒前进的这一路。','Tap the glowing space in the path of the virus to deploy your plasma cell.'],
 ['浆细胞会自动发射抗体。实战中再点它，还能手动抛射。','Plasma cells fire automatically. In battle, tap one to launch a lob shot.'],
 ['守住左侧，清除所有波次。实战时带上线粒体，它会持续生产 ATP。','Keep every wave away from the left edge. Bring a mitochondrion for more ATP.']
 ][s];
 plate(67,56,1538,139);
 line(both('1-1    第一次部署','1-1    First deployment'),127,128,43,749,'#ffe598','left');
 button(1330,88,220,72,both('跳过教学','Skip lesson'),start,'cream',26);
 plate(76,260,301,436);pic(c,'atp',167,330,73);
 line((s===0?50:s<3?75:0)+' ATP',267,334,29,125,'#ffe59a');
 const glow=(x,y,r)=>ring(c,x,y,r+5*Math.sin(animTime*5),'#fff9a1',9);
 panel(c,119,404,215,245,24,grad(404,245,'#fffde8','#ffcf7c'),s===2?'#38f3d6':'#ab713d',6);
 portrait(1,226,484,154,imageFrame());line(deck[1][0],227,566,27,190);line('75 ATP',227,612,25,174);
 if(s===1){glow(225,520,137);zone(99,382,252,287,()=>lesson.step++)}
 for(let i=0;i<6;i++){
  const x=414+198*i;
  panel(c,x,383,192,202,19,s===2&&i===1?'#80ffdfb0':'#ffe8c788',s===2&&i===1?'#fffca9':'#fff0c8',5)
 }
 if(!s){const y=477+Math.sin(animTime*3)*8;glow(919,y,101);pic(c,'atp',919,y,158);zone(801,354,245,249,()=>lesson.step++)}
 if(s===2){glow(708,484,87);zone(608,373,204,224,()=>lesson.step++)}
 if(s>=3)portrait(1,708,484,185,imageFrame());
 if(s<4){
  const ex=1440-62*t;foePic('p',ex,486,179);
  panel(c,ex-62,365,t>=1?62:124,13,6,'#bc3049');
  if(s===3)portrait(2,lerp(786,ex,t%1),482,80)
 }
 plate(76,738,1520,145);
 if(s===4)button(1240,774,310,73,both('选择伙伴  →','Pick allies  →'),start,'gold',28);
 line(both(...hint),s===4?660:836,809,32,s===4?1080:1433,'#fff1c7')
}
const guidePages=[
 [
 ['点按与修补','Tap and seal','点一下消灭小病毒，三颗团需要点两下。看到裂口，在四秒内依次点击两端的圆圈，或从一端划到另一端。','Tap a single virus once and a trio twice. Seal a crack in four seconds by tapping both circles or sliding between them.','超时会多出两颗小病毒。守到最后，漏过三组就会失守。这里不用 ATP。','A missed crack releases two more viruses. Survive the waves with fewer than three leaks. No ATP needed.'],
 ['皮肤的第一道防线','A barrier of cells','手指表面有一层紧密排列的角质细胞。肉眼很难看到的小损伤，也可能让某些型别的 HPV 接触到上皮深处的细胞。','Tightly packed cells protect your fingers. Tiny breaks can give some HPV types access to cells deeper in the epithelium.','修补和拦截会同时争抢你的注意力。日常生活中，尽量别抠疣或咬指甲，以免把病毒带到别处。','Watch the cracks as well as the moving particles. Avoid picking warts or biting nails to reduce the chance of spreading warts.']
 ],[
 ['沿水道送对信号','Trace the channels','选上方信号，再点右侧入口。沿弧线送到左侧相同图案，交叉处别拐弯。每路送对四枚，限时 63 秒。','Choose a signal above, then a right inlet. Follow the curve to a matching symbol on the left. Deliver four per lane in 63 seconds.','每四秒各补一枚，每七秒水道重排。在途信号沿原路走。先看哪一路缺货，再从左往右反查入口。','Stock refills every four seconds. Routes shift every seven. Signals in transit keep their paths. Trace back from a receiver that needs more.'],
 ['谁在接收消息？','Who receives what?','淋巴液把组织中的物质带进淋巴结。巨噬细胞可以吞入颗粒，树突状细胞会把抗原片段展示给 T 细胞。','Lymph carries material from tissues to a node. Macrophages engulf particles. Dendritic cells present antigen fragments to T cells.','滤泡树突状细胞能把免疫复合物留在表面，供 B 细胞辨认。这一关让你从信号的角度，看看同一座淋巴结里的分工。','Follicular dendritic cells hold immune complexes for B cells to inspect. Delivering different cargo lets you explore these jobs from the other side.']
 ],[
 ['先翻绿色隐窝','Open green pockets first','点击绿色加号拿卡，再选卡点空格。每张卡只能免费用一次。翻开其他隐窝时，可能会放出敌人。','Tap green plus signs, choose a card, then tap an empty space. Each free card works once. Other pockets can release enemies.','翻开「转」或「回」可关闭对应岔口。先保后排，再翻完 30 个隐窝并清场。第二次漏怪就会失败。','Open a Turn or Return pocket to close that crossing. Defend the back line, open all 30 pockets and clear the board. Two leaks end the run.'],
 ['藏在褶皱里的线索','Hidden in folds','腭扁桃体表面有很多深凹的隐窝。褶皱增大了接触面积，口咽里的物质能在这里与免疫细胞相遇。','Deep pockets called crypts increase the surface of the palatine tonsils. They bring material from the mouth and throat close to immune cells.','翻开之前，你无法预知里面的情况。咽痛有多种原因，A 群链球菌可以引起咽炎，部分口咽癌则与高危型 HPV 有关。','Opening pockets reveals hidden encounters. Group A strep can cause a sore throat. High-risk HPV is linked to some oropharyngeal cancers.']
 ],[
 ['跟着气流移动','Ride the airflow','拖动或用方向键移动，自动射击。靠近 ATP 拾取，花 25 切换伙伴。直射打单体，散射守三路，穿透打纵队。','Drag or use arrows to move. Fire is automatic. Collect ATP and spend 25 to switch. Focus on one, spread across three lanes or pierce a line.','按住右下角或空格蓄力，也可以选麦克风轻哼。蓄满震散弹幕。躲开边缘黏液，击败两阶段首领。','Hold the lower-right pad or Space, or choose the mic and hum. A full pulse clears shots. Dodge sticky edges and defeat both boss phases.'],
 ['声音从哪儿来？','Where voice begins','吸气时声带分开。发声时，呼出的气流使靠近的声带振动。你会感到吸气向左牵引，咳嗽向右推动。','Vocal folds open when we breathe in. Outgoing air sets the folds vibrating during speech. Feel the inward pull and the push of a cough.','HPV 6 型和 11 型可引起呼吸道乳头状瘤，影响声带振动，引起声嘶。声控只在本机分析声音，轻哼即可。','HPV types 6 and 11 can cause respiratory papillomas that disrupt vibration and lead to hoarseness. Voice input is processed locally. A gentle hum is enough.']
 ],[
 ['直击 HPV 大魔王','Target the HPV King','传送带免费送卡。看右侧金框，把浆细胞摆在能命中魔王的三路，点它可以抛射。魔王会跳路，瞄准本体，击破八段生命值。','Cards arrive free. Put plasma cells in the three gold lanes that reach the King. Tap to lob. Track his jumps and break all eight health bars.','每路医生整场只能出动一次。激光预警时放上皮屏障，它能挡两次。没有屏障，同路伙伴都会损失一半最大生命值。','Each doctor runs once for the whole fight. A fresh barrier blocks two lasers. Without one, every ally in the lane loses half its maximum health.'],
 ['从皮肤到隐窝','Cracks, signals and crypts','依次点裂口两端。用吞噬清理移除碎屑。接齐三枚信号，漏接会随机失去半数手牌。用巨噬细胞及时清理凋亡细胞。','Tap both ends of cracks. Use Clear on debris. Catch all three signals or lose half your hand at random. Keep macrophages near dying cells.','点开倒计时隐窝，防止周围九格爆炸。看转、回标记判断换路，中性粒细胞能挡一次链球菌冲撞。','Open timed pockets to prevent a 3 × 3 blast. Watch Turn and Return arrows. Each neutrophil can withstand one strep charge.'],
 ['逆风与交界警报','Wind and warning lines','气流会推动阵形。用声波震散黏液。发现感染格预告，横排中间放效应 T，竖列中间放驻留 T。','Wind shifts the formation. Use sound to break mucus. Center an effector T on a horizontal warning or a resident T on a vertical one.','后面几幕会同时出现不同部位的机关。留意金色标记，记忆 T 能追击。王冠碎裂后，继续盯紧金框。','Later acts combine hazards from several sites. Memory T cells pursue gold marks. Keep targeting the gold lanes after the crown breaks.'],
 ['同一个结果，不同的时间','Two tests, different times','人体图串起几个独立病例。手上的疣、声嘶和宫颈筛查结果各有背景，不能把它们连成一条体内传播路线。','The body map links separate cases. A wart, hoarseness and a cervical screening result have different histories. They do not trace a route through one body.','许多 HPV 感染没有症状。持续感染高危型 HPV 会增加癌前病变和癌症风险。疫苗有助预防，按当地建议筛查、跟进异常结果同样重要。','HPV often has no symptoms. Persistent high-risk infection increases the risk of precancer and cancer. Vaccination, recommended screening and follow-up all matter.']
 ]];
function showGuide(n){guideNo=n;spread=0;go('guide')}
function guideStart(){
 if(guideNo===1){beginSprint(false);sprint.state='run'}
 else if(guideNo<4){openFinal(guideNo);extra.state='run'}
 else if(guideNo===4)openEcho();
 else openKing()
}
function guideScene(){
 const n=guideNo,list=guidePages[n-1],v=spread?list[spread]:arcadeGuide(n,list[spread]),last=spread===list.length-1;
 bg(grounds[n-1]);shade(.57);plate(172,70,1328,803);
 line(n+'-10    '+(arcadeRun?arcadeLabel(n):tx(specials[n-1]))+'      ·      '+(spread+1)+' / '+list.length,836,141,29,910,'#91efdd');
 line(both(v[0],v[1]),836,219,49,1200,'#ffde95');
 panel(c,259,278,1154,230,31,grad(278,230,'#0b3346','#176069'),'#549b98',3);
 const row=(items)=>items.forEach((k,i)=>{
  const x=493+i*343,y=391+Math.sin(animTime*3+i)*6;
  if(i)line('›',x-172,386,64,70,'#ffdf80');
  if(k==='cut')drawCut({x,y,until:4,armed:0},{t:0});
  else if(typeof k==='number')portrait(k,x,y,182,imageFrame());
  else foePic(k,x,y,201)
 });
 if(n===1)row(spread?[7,'cut','flakes']:['p','g','cut']);
 else if(n===2){
  for(let i=0;i<3;i++){
   const x=465+370*i;portrait(cargo[i][2],x-85,390,131,imageFrame());
   line('←',x,390,42,60,'#ffdf80');foePic(cargo[i][0],x+85,390,127)
  }
 }else if(n===3&&!spread){
  for(let i=0;i<3;i++){c.save();c.translate(493+343*i-xs[i+2],392-ys[0]);pocketArt({row:0,col:i+2,opened:null},false);c.restore()}
 }else if(n===3)row([15,'strep',16]);
 else if(n===4)row(spread?[17,'pap',18]:[1,16,18]);
 else row([[1,7,'king'],['cut','relay','strep'],[3,'t',8],['p',19,20]][spread]);
 para(both(v[2],v[3]),287,561,26,1094,'#fff9e7',1.3);
 para(both(v[4],v[5]),287,661,25,1094,'#b6fff1',1.3);
 button(266,764,240,70,arcadeRun?arcadeTitle():'返回选关',arcadeRun?openArcade:()=>go('levels'),'cream',26);
 if(spread)button(708,764,246,70,'上一页',()=>flipPage(()=>spread--,-1),'navy',26);
 button(1048,764,356,70,last?both('准备出发','Get ready'):(spread===list.length-2?both('了解原理','The science'):'下一页'),last?guideStart:()=>flipPage(()=>spread++),'gold',27)
}

const manual=[
 ['出发之前','Before you start',
 '挑战模式从 1-1 起逐关开放，首次获胜会保存进度。点选关页左上角切换畅玩模式，可以直接进入任意关卡，普通关可从全部伙伴里选卡。','Challenge unlocks stages in order and saves first wins. Toggle Free Play at the top left to enter any stage and draft from all allies in regular battles.',
 '先看右侧会遇到谁，再从左侧选满卡槽。点上方卡片移出，翻页保留已选的伙伴。不确定怎么搭配就点推荐阵容。','Inspect encounters on the right. Fill your slots from the left. Tap a top card to remove it. Your picks stay when you turn the page. Try Recommended for a ready team.',
 '点卡再点空格，或点虚线框按建议布阵。开战前每张卡可放一次，吞噬清理能退回费用。开战后移除不退费。','Tap a card and a free space, or use a dashed suggestion. Deploy each card once before starting. Clear refunds the cost only before combat.'],
 ['守住每一路','Hold every lane',
 '点金色小球获得 25 ATP。线粒体每九秒产一枚。看卡牌左上角的费用和冷却时间，给紧急支援留点能量。','Gold orbs give 25 ATP. Each mitochondrion makes one every nine seconds. Check costs and cooldowns. Keep a reserve for emergencies.',
 '浆细胞自动直射，再点可抛射追击。红条感染格要在倒计时结束前清掉。效应 T 管横排三格，驻留 T 管竖列三格。','Plasma cells shoot automatically. Tap to lob at distant targets. Clear red timers before they expire. Effector T covers three tiles across, resident T three vertically.',
 '普通关每路只有一次 FBH 小医生救场。再次被突破就会失败。末波旗手出现时，记得看其他路。清完所有波次即可过关。','In regular battles the FBH doctor saves each lane once. Another breach loses the stage. Watch the flanks when the flag appears. Survive all waves to win.'],
 ['五处战场','Five sites',
 '手指表皮要及时清理皮屑、修补裂口。到达淋巴结后，留意紫色信号和蓝色滤泡。树突状细胞负责呈递，巨噬细胞清理凋亡细胞。','Clear flakes and seal cracks on the finger. In the lymph node watch purple signals and blue follicles. Use dendritic cells to relay and macrophages for cleanup.',
 '扁桃体隐窝中，金色岔口让目标换路，青色岔口让它回去。黏膜 IgA 可以阻止换路。声带附近随呼吸改变流速，先挂黏液再强扫。','In crypts, gold turns and cyan returns. IgA stops lane changes. Near the vocal folds, breathing alters the flow. Coat targets in mucus before sweeping.',
 '宫颈转化区的亮线会移动。让朗格汉斯细胞标记感染格，再让记忆 T 追击。第五章最后一战会用到前面各章的经验。','Follow the shifting cervical junction. Mark infections with Langerhans cells for memory T to pursue. The last battle combines challenges from all five sites.'],
 ['为什么换一种玩法','A change of perspective',
 '每章第十关都换个视角。第一章亲手封住裂口，第二章沿水道递送信号，第三章翻开隐窝，在未知中决定先保护哪里。','Every tenth stage changes perspective. Seal cracks by hand, deliver signals along channels, then decide what to protect as you open crypts.',
 '第四章随气流移动，可以开麦轻哼，也可按住空格或屏幕按钮。终章从传送带取卡，集中攻击金框三路。医生在八幕中共用。','In chapter four, move with the airflow and hum or hold Space or the on-screen pad. In the finale, use belt cards in the three gold lanes. Doctors are shared across eight acts.',
 '点暂停后可以调整语言和音乐。进度保存在当前设备的浏览器里。隐私窗口关闭或清除网站数据后，进度可能丢失。','Pause to change language or music. Your browser stores progress on this device. Closing a private window or clearing site data may erase it.'],
 ['认识 HPV','Understanding HPV',
 '人乳头瘤病毒是一大类病毒。不同型别偏好的部位不同，有的与手部寻常疣有关，有的可引起生殖器疣或喉乳头状瘤。','Human papillomaviruses form a large family. Some types cause common hand warts. Others can cause genital warts or papillomas in the larynx.',
 '任何性别的人都可能感染。很多感染没有症状，多数会在一两年内自行消退。持续感染某些高危型别会增加宫颈癌、口咽癌等风险。','People of any sex can acquire HPV. Many infections have no symptoms. Most clear within a year or two. Persistent high-risk HPV raises the risk of cervical, oropharyngeal and other cancers.',
 '地图分别展示不同部位的病例。把它们放在一起，是为了比较屏障、免疫识别与长期随访这几种不同的保护方式。','The maps show separate cases. Compare protection at the tissue surface, immune recognition and the role of follow-up over time.'],
 ['把线索带回生活','Beyond the game',
 'HPV 疫苗可以预防多种相关感染，不能治疗已经存在的感染。接种时间和剂次可咨询当地接种机构。','HPV vaccines prevent many new infections. They cannot treat existing ones. Check local vaccination recommendations for timing and doses.',
 'HPV 检测关注高危型病毒，宫颈细胞学检查关注细胞变化。即使接种过疫苗，适龄人群仍应按当地建议接受宫颈筛查。','An HPV test looks for high-risk virus. Cervical cytology looks for cell changes. Follow local screening guidance even if vaccinated.',
 '阳性不代表已经患癌。保留报告，与医生商量后续检查。想深入了解某个角色，可以翻开图鉴里的「生物学意义」。','A positive result does not mean cancer. Keep your report and discuss follow-up with a clinician. To explore the science behind each character, open Biology in the field guide.']
];
function rules(){
 bg('book');
 for(let side=0;side<2;side++){
  const v=manual[spread*2+side],x=128+790*side;
  line(both(v[0],v[1]),x+309,121,42,636,'#753515');
  for(let j=0;j<3;j++){
   const y=216+172*j;
   oval(c,x+20,y,20,20,'#127065');line(j+1,x+20,y,23,35,'white');
   para(both(v[j*2+2],v[j*2+3]),x+58,y,english?23:25,563,'#523521',1.32)
  }
 }
 button(124,745,218,64,'上一页',()=>flipPage(()=>spread=(spread+2)%3,-1),'cream',25);
 line((spread+1)+' / 3',443,779,28,139,'#683918');
 button(548,745,218,64,'下一页',()=>flipPage(()=>spread=(spread+1)%3),'teal',25);
 button(937,737,266,74,'返回主菜单',()=>go('home'),'cream',27);
 button(1245,737,278,74,'开始游戏',()=>selectChapter(Math.min(5,Math.floor(cleared/10)+1)),'gold',28)
}
