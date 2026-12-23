'use strict';
function kingStory(){
 const n=king.n,a=kingActs[n],t=animTime,slide=1-Math.pow(1-clamp(king.elapsed/.48),3);
 bg(grounds[a.site]);shade(.84);
 c.save();c.translate(-60*(1-slide),0);
 panel(c,54,42,532,856,42,grad(40,860,'#134a5d','#09273f'),'#7dccbf',3);
 for(let j=0;j<8;j++)ring(c,320,437,80+j*40,'#8ffff414',1);
 line(['手指皮肤','颈部淋巴结','腭扁桃体','喉部','宫颈转化区'][a.site],320,106,34,433,'#fff0b2');
 kingBody(320,157,a.site,t);
 line('部位示意   /   '+(a.site===4?(n?'回到第一幕':'初次检查'):'独立情境'),320,856,23,443,'#a0dddb');
 c.restore();
 c.save();c.translate(34*(1-slide),0);
 line('5-10     无声的最后一格     /     第 '+(n+1)+' 幕',660,93,27,551,'#95eddd','left');
 line(a.name,656,182,65,585,'#ffdf8c','left');
 kingArt(1430,169,263,t,8-n);
 for(let j=0;j<8;j++)panel(c,660+j*68,248,58,8,4,j<n?'#5dcfc5':j===n?'#ffca68':'#4c6a7a','',0);
 panel(c,645,302,940,172,31,grad(300,178,'#fff9e9','#ffe7be'),'#fece8d',3);
 line(a.visit,691,347,25,775,'#a4542f','left');
 line('“'+a.quote+'”',686,411,35,848,'#522c29','left');
 panel(c,645,505,940,182,28,'#0b3548ed','#45868c',3);
 pic(c,'doctor',725,596,142,142,0,0);
 line('FBH 小医生',805,550,24,651,'#83f6da','left');
 para(a.doctor,805,601,25,745,'#f0fbfc',1.4);
 line(a.tip,655,724,26,932,'#ffefb2','left');
 line([4,5,7].includes(n)?'点声波或按空格。也可自选开麦轻哼，声音只在本机分析。':n?'阵容已保留。注意大魔王落地时亮起的三路。':'点传送带上的卡，再点空格。把火力集中到大魔王所在的三路！',655,765,22,938,'#b8eee6','left');
 if(king.mode==='story'){
  button(650,804,212,69,'第五章选关',zoneMenu,'navy',24);
  if(n>0&&!king.auto)button(878,804,227,69,'从第一幕开始',()=>{
   kingMode('restart')
  },'cream',23);
  else if(king.auto)button(878,804,227,69,'停下细读',()=>{king.auto=false},'cream',23);
  else button(878,804,227,69,'首领图鉴',()=>kingBook('king'),'cream',23);
  button(1162,799,415,77,king.auto?'继续战斗  '+Math.ceil(6-king.elapsed):'进入战场',()=>kingMode('fade'),'gold',32)
 }
 c.restore()
}
function kingEnd(){
 bg('m5');shade(.79);
 plate(174,65,1324,811);
 title('无声的最后一格',836,157,60);
 line('5-10   /   八幕完成',836,228,25,600,'#93e9dc');
 kingReport(371,269,0);kingReport(884,269,1);
 line('“我最近挺好的，没觉得哪儿不舒服。”',836,495,34,1100,'#fff3ce');
 line('多数 HPV 感染会自行消退。高危型 HPV 持续感染可能引起癌前病变，',836,570,27,1150,'#e8fffa');
 line('即使没有明显不适，也要重视检查结果，按医生建议随访。',836,616,27,1150,'#e8fffa');
 line('接种 HPV 疫苗有助于预防相关感染。适龄人群仍需按建议进行宫颈筛查。',836,685,24,1150,'#ffdb96');
 button(362,748,287,74,'返回主菜单',()=>go('home'),'cream',27);
 button(692,748,287,74,'首领图鉴',()=>kingBook('king'),'teal',27);
 button(1024,748,287,74,'再玩一次',openKing,'gold',27)
}
function kingReport(x,y,later){
 panel(c,x,y,418,161,22,'#fff5d7','#d59b4d',4);
 line(later?'后来复查':'初次检查',x+30,y+41,24,270,'#804227','left');
 line(later?'再次检出同型高危 HPV':'检出高危型 HPV',x+30,y+107,24,295,'#214153','left');
 const j=x+351,k=y+75;
 for(let a=0;a<6;a++){
  const z=a*TAU/6;
  oval(c,j+28*Math.cos(z),k+28*Math.sin(z),14,14,'#fac6b3')
 }
 oval(c,j,k,15,15,later?'#b63276':'#dd6d81');ring(c,j,k,24,'#ef9e2c',4)
}

function kingBelt(){
 const k=king,t=k.t;
 panel(c,-8,-8,1690,202,9,grad(0,190,'#184f64','#0b293d'),'#072437',4);
 panel(c,13,10,1274,115,20,'#072131','#4c98a0',4);
 c.save();c.beginPath();c.roundRect(17,13,1266,110,18);c.clip();
 for(let i=0;i<24;i++){
  const x=i*62-(t*70)%62;
  royalPath('M'+x+' 21 l-24 45 24 45',null,'#205369',13)
 }
 for(const card of k.cards){
  const x=card.x,i=card.i,active=k.selected===card;
  panel(c,x-64,16,128,104,16,active?'#9affdd':grad(16,104,'#fff8df','#ffcf86'),active?'#16c5ba':'#a56b32',3);
  portrait(i,x,52,79);
  line(deck[i][0],x,101,20,119,'#522d24');
  if(x<1343)zone(x-64,12,Math.min(128,1280-x+64),111,()=>{
   k.selected=active?null:card;k.remove=false;k.move=null
  })
 }
 c.restore();
 panel(c,28,125,1239,5,2,'#235067','',0);panel(c,28,125,1239*clamp(1-(k.deal-t)/2.85),5,2,'#8afbe4','',0);
 button(1304,23,166,82,'',()=>{k.remove=!k.remove;k.selected=k.move=null},k.remove?'pink':'cream',24);
 portrait(5,1346,63,78,k.remove?1:0);
 txt(c,k.remove?'取消':'吞噬',1421,64,25,'#532b1c');
 button(1480,23,166,82,'暂停',()=>{kingMicStop();pause(true)},'teal',27);
 line('HPV 大魔王',119,161,27,201,'#ffe9b1');
 line('第 '+(k.n+1)+' 幕   '+kingActs[k.n].name,411,161,25,322,'#a6fff2');
 const ratio=k.hp/kingHP[k.n];
 panel(c,603,145,622,32,14,'#411e3c','#caa1a8',2);
 if(ratio>0)panel(c,605,147,618*ratio,28,12,grad(147,28,'#ffad98','#d63064'),'#0000',0);
 txt(c,k.hp+' / '+kingHP[k.n],914,162,22,'#fff6d7',4);
 for(let j=0;j<8;j++)panel(c,1253+j*49,147,42,28,7,j<k.n?'#354d62':j===k.n?'#ffdf78':'#f06a94','#091e33',2)
}
function kingFloor(){
 const k=king,t=k.t,n=k.n;
 bg(grounds[kingActs[n].site]);
 if(n>=5){
  const hor=n===5||n===7&&Math.floor(t/16)%2===0;
  for(let j=0;j<5;j++){
   c.save();c.beginPath();
   if(hor)c.rect(0,ys[j]-68,1672,136);else c.rect(xs[j]-98,184,196,680);
   c.clip();bg(grounds[j]);c.restore()
  }
 }
 for(const r of kingRows){
  const y=ys[r];
  for(let col=0;col<6;col++)panel(c,xs[col]-91,y-62,182,124,17,k.selected&&!kingAt(col,r)?'#75fff74a':'#fffdf514',k.selected?'#1b817e':'#92574747',2);
  if(kingRange(r)){
   panel(c,106,y-63,1160,126,18,'#fffca31c','#f4ab33ad',3);
   royalPath('M1234 '+(y-18)+' l15 18 -15 18',null,'#fff6a1',7)
  }
  if(!k.spent.includes(r))pic(c,'doctor',54,y,99,99,0,0);
  else if(k.rescue?.r===r&&t-k.rescue.t<1.2)pic(c,'doctor',55+(t-k.rescue.t)*1080,y,107,107,0,1+Math.floor(t*8)%2);
  else oval(c,54,y,14,14,'#55343e8c')
 }
 if(k.siege){
  const sy=ys[k.siege.r];
  panel(c,107,sy-61,1140,122,22,'#c400334f','#ed2742',5);
  for(let x=170;x<1200;x+=126)royalPath('M'+x+' '+(sy-39)+' l-36 39 36 39',null,'#ffdbc59a',10)
 }
 if(n===3||n>=5)drawCryptGates(false);
 drawDebris();
 for(const f of fields){
  const x=xs[f.col],y=ys[f.row],color=f.ifn?'#058d93':'#2859af';
  panel(c,x-282,y-60,564,120,28,color+'44',color,4);
  txt(c,(f.ifn?'干扰素':f.mucus?'黏附':'IgA')+' '+Math.ceil(f.until-t),x-108,y+42,20,'#fff',5)
 }
 for(const v of k.events)if(v.type==='infection'&&t>=v.active)pic(c,'tile',xs[v.col],ys[v.r],179,121);
 if(k.airUntil>=t){
  for(const r of kingRows.filter(kingRange)){
   const y=ys[r];panel(c,98,y-62,1172,124,18,'#1496ce42','#67eeff',3);
   for(let j=0;j<5;j++){
    const d=k.wind||1,x=150+(j*220+(t*220*d%1030)+1030)%1030;
    royalPath('M'+x+' '+(y+36)+' h'+(d*64)+' l'+(-d*14)+' -12',null,'#ecffffdc',6)
   }
  }
 }
 for(const v of k.events)if(v.type==='slam'){
  const y=ys[v.r];panel(c,104,y-63,1160,126,14,'#da1a3959','#fb353c',4);
  for(let x=150;x<1200;x+=92)royalPath('M'+x+' '+(y-48)+' l-28 48 28 48',null,'#ffaf9699',9)
 }
}
function kingBoss(){
 const k=king,t=k.t,r=k.row,d=clamp((t-k.jump)/.76),lift=Math.sin(d*PI);
 const hurt=clamp(1-(t-k.hit)*5),cast=clamp(1-(t-k.stamp)/1.28),summon=clamp(1-(t-k.summon||3)/.88);
 const y=lerp(ys[k.old],ys[r],d)-68*lift,x=1460-98*lift+14*hurt-26*Math.sin(PI*cast);
 panel(c,1269,ys[r]-192,386,384,50,grad(ys[r]-190,380,'#231740df','#661653d9','#211832de'),'#ffdb78',6);
 for(let j=0;j<3;j++)ring(c,1462,ys[r],145+19*j,'#ffafbd47',3);
 for(let j=0;j<11;j++){
  const a=j*TAU/11+t*.55;
  oval(c,1462+177*Math.cos(a),ys[r]+177*Math.sin(a),6,6,'#ffe7ab')
 }
 if(k.tag>t)ring(c,1462,ys[r],174,'#ffe86f',6);
 const raise=Math.max(Math.sin(PI*cast),summon,k.siege ? .78 : 0);
 if(k.siege){
  const sy=ys[k.siege.r];
  const size=20+9*(5-k.siege.until+t);
  oval(c,1321,sy,size,size,royalLight(1321,sy,size,'#fff594','#ec195c'));
  txt(c,'抛射打断 '+Math.ceil(k.siege.until-t),1120,sy-38,23,'#fff8af',6)
 }
 c.save();c.translate(x,y);c.rotate(.08*lift-.12*raise+.06*hurt);
 kingArt(0,0,356,t,8-k.n,raise,hurt);c.restore();
 if(cast||summon){
  const color=cast?'#ffd482':'#fc99ee';
  ring(c,x-132,y+15,35+20*raise,color,5);
  oval(c,x-132,y+15,30,30,royalLight(x-132,y+15,31,'#fff',color));
  txt(c,cast?kingNames[k.spell]:'召唤',1450,ys[r]+159,26,'#ffedaa',6)
 }
 if(k.mode==='hit')burst(c,x,y,k.elapsed/1.2,'#ffd28a',56,315)
}
function kingObjects(){
 const k=king,t=k.t;
 for(const u of k.units){
  const x=xs[u.col],y=ys[u.r],a=t-u.last;
  c.save();if(t-u.moved<.44)c.translate((xs[u.from]-x)*(1-clamp((t-u.moved)/.44)),0);
  if(u.i>=19)zoneArt(u.i,x,y,124,t,a);
  else if(u.i>=17)airArt(u.i,x,y,123,t,a);
  else if(u.i>=15)cryptPortrait(u.i,x,y,123,t,a);
  else if(u.i===7)fieldArt(c,7,x,y,151,t,'battle',0);
  else actor(c,deck[u.i][2],x,y,t+u.r,a<.72?'act':'idle',a/.72,.87,true,true);
  if(u.i===1&&u.arc<=t)royalPath('M'+(x+11)+' '+(y-32)+' q28 -41 61 -2 l-15 -5',null,'#d68619',6);
  panel(c,x-34,y+49,68,8,4,'#37273b','#38273a',2);
  panel(c,x-34,y+49,68*u.hp/(u.i===7?4:2),8,4,'#62efbb','',0);
  if(u.i===18)txt(c,u.charge<=t?'强扫':Math.ceil(u.charge-t)+'s',x+50,y-34,19,'#fff2b5',5);
  if(u.canBrace)txt(c,'盾',x+52,y-36,20,'#91ffff',5);
  if(u.mute>t||u.sticky>t)txt(c,'停火 '+Math.ceil(Math.max(u.sticky||0,u.mute)-t),x,y,24,'#fff6b9',6);
  c.restore()
 }
 if(k.n===3||k.n>=5)for(const col of gateCols())for(const y of ys){
  const x=xs[col]-69;
  oval(c,x,y+40,20,19,col===5?'#75310e':'#075464');
  txt(c,col===5?'转':'回',x,y+40,22,col===5?'#ffe571':'#97ffef')
 }
 airMotion();hazardArt();
 for(const m of k.mobs){
  const y=enemyY(m);
  if(m.kind==='strep')showChain(m,y);
  else if(m.kind==='g')packArt(m.x,y,136,Math.ceil(m.hp/15),t,t-m.hit<.2);
  else if(m.kind==='p'||m.kind==='fork'&&routesHidden())raw(c,13,m.x,y,105,virusPose(t,t-m.hit<.2));
  else if(nodeHP[m.k])nodeFoe(m,y);
  else if(m.kind==='film'){
   filmArt(m.x,y,118,t);
   txt(c,'菌膜遮挡',m.x,y-49,19,'#9fffea',5)
  }
  else if(m.kind==='f')bannerActor(c,m.x,y,t,'act',t%1.6/1.6,.85);
  else foePic(m.kind,m.x,y,122);
  if(m.kind==='fork')txt(c,forkTag(m)||'?',m.x,y-46,21,'#fffcb8',5);
  if(m.held>t)drawTether(m,y);
  if(m.slow>t)ring(c,m.x,y,47,'#73ffff',3);
  drawLob(m,y)
 }
 for(const s of k.shots){
  const x=s.x,y=s.y;
  if(s.i===20)zoneArt(20,x,y,64,t,.38);else if(s.i===1)raw(c,0,x,y,s.arc?81:58,0,PI/2);
  else oval(c,x,y,11,11,'#0fa694')
 }
 for(const v of k.opened)pocketArt(v,true);
 for(const v of k.events){
  const x=xs[v.col],y=ys[v.r],left=Math.ceil(v.at-t);
  if(v.type==='rift')drawCut(v,{t,stroke:k.drag});
  if(v.type==='pot'){
   pocketArt(v,true);
   oval(c,x+60,y-40,24,21,left<=3?'#cf2441':'#572039');
   txt(c,''+left,x+60,y-40,23,'#fff4b4')
  }
  if(v.type==='infection'){
   const wait=t<v.active,color=wait?'#ffe779':'#fa354a';
   panel(c,x-89,y-60,178,120,18,wait?'#ffac111c':'#c7003021','#722843',7);
   panel(c,x-89,y-60,178,120,18,'#0000',color,4+Math.sin(6*t));
   if(!wait&&v.kind){
    if(v.kind==='pap')airArt('pap',x+54,y+14,74,t);else zoneArt(v.kind,x+54,y+14,74,t);
   }
   if(!wait||v.center){
    panel(c,x-76,y-59,152,31,13,wait?'#713419':'#991641');
    txt(c,wait?(v.id===3?'效应 T ':'驻留 T ')+Math.ceil(v.active-t)+'s':(v.mark?'标记 ':v.kind==='persist'&&v.hp>20?'持续 ×2 ':v.kind==='cluster'?'异常团 ':v.kind==='pap'?'提速 ':'感染 ')+left+'s',x,y-43,20,'#fffcd4')
   }
  }
  if(v.type==='wind'||v.type==='slam')txt(c,(v.type==='wind'?(v.dir>0?'呼气 →':'← 吸气'):'激光')+' '+left,1130,y-39,26,'#fff3a0',6);
  if(v.type==='mucus')for(let j=0;j<6;j++)oval(c,xs[j],y+26,77,35,'#45ecda61')
 }
 for(const v of k.events)if(v.type==='signal'&&t>=v.start){
  const y=ys[v.r];
  ring(c,v.x,y,53,'#fff49a',6);nodeArt('relay',v.x,y,116,t,'idle');
  txt(c,v.num+'/3',v.x,y-47,22,'#fffbc3',5)
 }
 if(k.trace&&t-k.trace.t<.48){
  const a=k.trace;
  royalPath('M'+a.x+' '+a.y+' L'+a.tx+' '+a.ty,null,'#8bfffb',9);
  ring(c,a.tx,a.ty,42+48*(t-a.t),'#c6fff2',7)
 }
 if(k.eat&&t-k.eat.t<.51)portrait(5,k.eat.x,k.eat.y,128,Math.floor((t-k.eat.t)*5));
 if(k.beam&&t-k.beam.t<.5)panel(c,k.beam.x,ys[k.beam.r]-19,1352-k.beam.x,38,18,'#fff4ad','#f44b49',9);
 if(t-k.blast?.t<.7)burst(c,k.blast.x,k.blast.y,(t-k.blast.t)/.7,'#e53943',50,290);
 if(t-k.pulse<.82){
  const x=110+1500*(t-k.pulse);
  royalPath('M'+x+' '+(ys[k.row]-175)+' q165 175 0 350',null,'#81ffff',23)
 }
 for(const f of k.fx)txt(c,f.s,f.x,f.y-34-40*(t-f.t),24,f.color,5)
}
function kingScene(){
 const k=king,t=k.t;
 if(k.mode==='story')return kingStory();
 if(k.mode==='win')return kingEnd();
 if(k.mode==='restart'){
  kingStory();zones=[];shade(.74);plate(385,263,902,408);
  line('从第一幕重新开始？',836,365,42,800,'#ffdf91');
  line('这会替换上一次保存的终章进度。',836,440,27,800,'#fefae1');
  button(475,521,330,77,'保留进度',()=>kingMode('story'),'teal',28);
  button(864,521,330,77,'重新开始',()=>{
   king.save=kingStart();try{localStorage.setItem(kingSlot(),JSON.stringify(king.save))}catch{localOK=false}kingRestore()
  },'cream',28);return
 }
 kingFloor();kingBoss();kingObjects();kingBelt();
 panel(c,0,860,1672,84,4,'#0a3246','#1b687c',4);
 const air=k.n===4||k.n===5||k.n===7;
 const tips={1:'同路直射。点浆细胞抛射，能打断蓄力激光或追击换路目标。',2:'点一只小怪、遮挡路标的菌膜或大魔王。',3:'放在横向三格中间，自动清除同一行的感染。',4:'延长附近三格的清除期限。',6:'减速同路目标，打断冲撞，封住岔口。',7:'挡两次激光，保护整路伙伴。',8:'放在竖向三格中间，自动清除同一列的感染。',9:'近战、清屑，自动处理周围九格的凋亡细胞。',10:'先点要移动的伙伴，再点空格。',11:'让相邻伙伴加速，还能替他们挡球。',12:'点一个已经激活的感染格，立即清除。',13:'放在中段，给附近三路的信号减速并延时。',14:'放到第 2 至 4 列，留存免疫复合物，换取浆细胞。',15:'网住附近三路的目标，中断冲撞。',16:'近身迎击菌链，能扛住一次冲撞。',17:'向相邻三路投黏液，让敌人减速。',18:'点已部署的纤毛细胞强扫，击退黏附目标。',19:'扫描相邻三路，标记感染格，让记忆 T 追击。',20:'追击已标记的感染格，也能攻击大魔王。'};
 const hint=k.remove?'点伙伴或碎屑清理。':t<k.until?k.banner:k.selected?tips[k.selected.i]:t<5?'点传送带上的卡，再点空格。金框内三路可以直接攻击大魔王。':'点浆细胞抛射，越过小怪直击本体。留意右侧金框的三路。';
 line(hint,air?558:836,903,27,air?1070:1560,'#ffedb9');
 if(air)button(1118,872,218,54,k.mic?'关闭麦克风':k.pending?'取消授权':'开麦 · 轻哼',kingMicToggle,k.mic?'pink':'cream',22);
 if(air)button(1354,872,287,54,k.airUntil<t?'等待气流':k.ready<=t?'释放声波  /  空格':'冷却 '+Math.ceil(k.ready-t)+' 秒',kingAir,k.airUntil>=t&&k.ready<=t?'teal':'navy',23);
 if(k.mode==='fade'){
  const u=clamp(k.elapsed/.52),[dx,dy]=kingSites[kingActs[k.n].site];
  const x=320+dx,y=157+dy,r=19+1760*u*u;
  c.save();c.beginPath();c.rect(0,0,1672,941);c.moveTo(x+r,y);c.arc(x,y,r,0,TAU);c.clip('evenodd');
  kingStory();c.restore();zones=[];ring(c,x,y,r,'#ffdf8a',8)
 }
 if(k.mode==='hit'){zones=[];title(k.n===7?'王冠破碎！':'击破第 '+(k.n+1)+' 段',820,458,64)}
 if(paused||phase==='lost'){
  zones=[];shade(.67);plate(419,269,834,425);
  title(phase==='lost'?'防线被突破了':'战斗暂停',836,353,48);
  line(phase==='lost'?'第 '+(k.failed+1)+' 路失守了。重试时会保留本幕开局阵容。':'退出后，从这一幕开头继续。',836,430,26,759,'#efffdb');
  button(505,498,318,80,'第五章选关',zoneMenu,'cream',30);
  button(852,498,318,80,phase==='lost'?'重试本幕':'继续战斗',phase==='lost'?()=>kingRestore():()=>pause(false),'teal',30);
  if(paused)button(703,605,266,51,'重打本幕',()=>kingRestore(),'navy',22)
 }
}
