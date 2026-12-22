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
   k.selected=active?null:card;k.remove=false
  })
 }
 c.restore();
 panel(c,28,125,1239,5,2,'#235067','',0);panel(c,28,125,1239*clamp(1-(k.deal-t)/3.55),5,2,'#8afbe4','',0);
 button(1304,23,166,82,k.remove?'取消清理':'吞噬清理',()=>{k.remove=!k.remove;k.selected=null},k.remove?'pink':'cream',24);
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
 if(k.n===0||k.n>=5)panel(c,xs[3+Math.floor(t/7)%3]-5,198,10,649,5,'#78ffe293','#238a8788',2);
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
  else if(u.i===16)cryptPortrait(16,x,y,123,t,a);
  else if(u.i===7)fieldArt(c,7,x,y,151,t,'battle',0);
  else actor(c,deck[u.i][2],x,y,t+u.r,a<.72?'act':'idle',a/.72,.87,true,true);
  if(u.i===1&&u.arc<=t)royalPath('M'+(x+11)+' '+(y-32)+' q28 -41 61 -2 l-15 -5',null,'#d68619',6);
  panel(c,x-34,y+49,68,8,4,'#37273b','#38273a',2);
  panel(c,x-34,y+49,68*u.hp/(u.i===7?5:2),8,4,'#62efbb','',0);
  if(u.mute>t)txt(c,'停火 '+Math.ceil(u.mute-t),x,y,24,'#fff6b9',6);
  c.restore()
 }
 for(const m of k.mobs){
  const y=ys[m.r];
  if(m.kind==='p')raw(c,13,m.x,y,105,virusPose(t,t-m.hit<.2));
  else foePic(m.kind,m.x,y,122);
  if(m.slow>t)ring(c,m.x,y,47,'#73ffff',3)
 }
 for(const s of k.shots){
  const x=s.x,y=s.y-(s.arc?106*Math.sin(Math.min(1,(t-s.t)*.59)*PI):0);
  if(s.i===20)zoneArt(20,x,y,64,t,.38);else if(s.i===1)raw(c,0,x,y,s.arc?81:58,0,PI/2);
  else oval(c,x,y,11,11,'#0fa694')
 }
 for(const v of k.events){
  const x=xs[v.col],y=ys[v.r],type=v.type,left=Math.ceil(v.at-t);
  const age=clamp((t-v.born)*1.85);
  if(age<1)oval(c,lerp(1330,x??1220,age),lerp(ys[k.row],y,age)-95*Math.sin(age*PI),23,23,'#fe6baf');
  if(type==='signal'){
   ring(c,v.x,y,53,'#fff49a',6);nodeArt('relay',v.x,y,116,t,'idle');continue
  }
  if(type==='wind'||type==='slam'){
   txt(c,(type==='wind'?(v.dir>0?'呼气 →':'← 吸气'):'重击')+' '+left,1130,y-39,26,'#fff3a0',6);continue
  }
  if(type==='pot'){
   for(let i=0;i<4;i++)oval(c,x,y,69-12*i,55-10*i,['#602046','#df799b','#ae416b','#341634'][i]);
   ring(c,x,y,46,left<=3?'#ff483e':'#ffcb74',4);
   txt(c,''+left,x,y,36,'#fff6b4',4);continue
  }
  if(type==='rift'){
   royalPath('M'+(x-70)+' '+y+' l38 -24 18 45 30 -42 49 31',null,'#ae224b',19);
   royalPath('M'+(x-70)+' '+y+' l38 -24 18 45 30 -42 49 31',null,'#ffe2a7',6)
  }else if(type==='mucus')airArt('plug',x,y,132,t);
  else if(type==='lock'){
   ring(c,x,y-19,29,'#ae61ed',13);panel(c,x-47,y-18,94,59,16,'#763eab','#f7dcff',4);
   txt(c,'×'+v.left,x,y+10,27,'white')
  }else{ring(c,x,y,51,'#d73652',6);zoneArt(type==='split'?'cluster':'persist',x,y,104,t)}
  txt(c,kingNames[type]+' '+left,x,y+48,21,'#ffe89a',5)
 }
 if(k.beam&&t-k.beam.t<.5)panel(c,102,ys[k.beam.r]-19,1250,38,18,'#fff4ad','#f44b49',9);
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
   king.save=kingStart();try{localStorage.setItem(kingKey,JSON.stringify(king.save))}catch{localOK=false}kingRestore()
  },'cream',28);return
 }
 kingFloor();kingBoss();kingObjects();kingBelt();
 panel(c,0,860,1672,84,4,'#0a3246','#1b687c',4);
 const air=k.n===4||k.n===5||k.n===7;
 const tips={1:'同路直射。点已放置的浆细胞，可越过小怪抛射。',2:'点一只小怪，或直接点右侧的大魔王。',12:'点一个目标，或直接点右侧的大魔王。',19:'扫描相邻三路，标记异常格，让记忆 T 追击。',20:'标记后可越过小怪追击本体。',7:'放在前排挡住重击。',9:'近身攻击相邻三路。放在第六列能打中本体。',16:'近身横扫同路。放在第六列能打中本体。',13:'放在中段，接应附近三路的信使。'};
 const hint=k.remove?'点一名伙伴将其移除。':t<k.until?k.banner:k.selected?tips[k.selected.i]:t<5?'点传送带上的卡，再点空格。金框内三路可以直接攻击大魔王。':'点浆细胞抛射，越过小怪直击本体。留意右侧金框的三路。';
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
