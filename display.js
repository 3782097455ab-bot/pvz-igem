'use strict';
function showDocs(){
 for(const v of docs){
  const y=ys[v.row],run=v.state==='running',step=run?Math.floor((time-v.start)*9)%2+1:0;
  if(v.state==='spent'){oval(c,51,y,17,17,'#2634446e');continue}
  if(chosen===v.row&&!run)ring(c,52,y,46,'#fff9c9',5);
  if(run)for(let j=0;j<4;j++)oval(c,v.x-33-j*21,y+14*j-20,32-j*6,3,'#fff6c8b0');
  oval(c,v.x,y+49,38,8,'#3c143748');pic(c,'doctor',v.x+7,y+(run?Math.sin(time*25)*5:0),111,111,0,step)
 }
}
function terrainArt(){
 if(larynx)return airField();
 if(nodeMode())return nodeLabels();
 const dashed=(x,y,toX,toY)=>{
  c.save();c.strokeStyle='#fff6d1';c.lineWidth=5;c.setLineDash([8,11]);c.beginPath();c.moveTo(x,y);c.lineTo(toX,toY);c.stroke();c.restore()
 };
 if(biome===0){
  drawDebris()
 }else if(biome===1){
  ['T 区','交界','滤泡'].forEach((s,j)=>txt(c,s,xs[j],161,23,'#ccfff0',6));
 }else if(biome===2){
  if(crypt){cryptField();return}
  dashed(xs[3],213,xs[3],835);
  ys.forEach((y,i)=>{ring(c,xs[3],y,27,'#5d2c68',10);ring(c,xs[3],y,25,'#fff2ac',4)});
  txt(c,'岔口',xs[3],163,26,'#fff7ae',6)
 }else if(biome===3){
  for(const r of voice()?[1,3]:[2]){
   c.beginPath();for(let i=104;i<=1664;i+=5)c.lineTo(i,ys[r]+47+9*Math.sin(i/22+time*8));
   c.strokeStyle=voice()?'#ff8a24':'#5ef7ee';c.lineWidth=5;c.stroke()
  }
  txt(c,(voice()?'发声 · 2、4 路':'呼吸 · 第 3 路')+'　'+Math.ceil(4-waveTime()%4)+'s',810,164,24,'#fff1c3',6)
 }else{
  dashed(xs[3],193,xs[3],842);
  panel(c,xs[joint()]-6,191,12,658,6,'#60ffd8','#156352',3);
  txt(c,'交界 '+Math.ceil(7-waveTime()%7)+'s',xs[joint()],165,24,'#eaffde',6);
  if(focus)for(let col=0;col<8;col++)panel(c,xs[col]-86,ys[focus.row]-58,172,116,23,'#90ffeb3d','#00aa8c',4)
 }
}
function battle(){

 if(page==='king')kingGround();else if(larynx)airBackground();else if(nodeMode())paintNodeMap();else c.drawImage(imgs[grounds[biome]],0,0,1672,941);
 const reveal=isReveal();
 if(reveal)drawPockets();
 else{
 panel(c,-4,-6,1680,143,12,'#10384b');
 panel(c,14,23,201,82,37,'#fff1d2');pic(c,'atp',53,63,56);txt(c,atp+' ATP',145,66,28);
 hand();
 panel(c,1486,21,164,83,30,'#97efce');txt(c,phase==='plan'?'开战':phase!=='play'?(page==='king'?'终章':'重试'):paused?'继续':'暂停',1568,64,31);
 if(page!=='king'||king.n===0||king.n>=5)terrainArt();
 }
 if(sel===3||sel===8||sel===12)for(const f of foes.filter(f=>f.k==='t')){for(const d of (sel===12?[0]:[-1,0,1])){
   const a=f.col+(sel===3?d:0),r=f.row+(sel===8?d:0);
   if(xs[a]&&ys[r])panel(c,xs[a]-89,ys[r]-58,178,116,24,'#fffdd921','#ffe350',5)
  }}
 if(sel===10&&carrier)ring(c,xs[carrier.col],ys[carrier.row],56,'#b5ff77',6);
 if(sel>=0&&![2,4,5,6,12].includes(sel)){
  for(let row=0;row<ys.length;row++)for(let col=0;col<8;col++){
   if(reveal&&coveredAt(row,col)||[...units,...blocks].some(u=>u.row===row&&u.col===col))continue;
   oval(c,xs[col],ys[row],5,5,'#fffbdeb0')
  }
 }
 const opening=suggestions();
 if(opening.length){
  panel(c,1190,142,450,43,19,'#163d50ed','#9bffe2',2);
  txt(c,'建议站位   ·   点虚线框可直接部署',1415,164,21,'#a1ffdf');
  for(const [id,col,row] of opening){
   const x=xs[col],y=ys[row];
   c.save();c.setLineDash([10,7]);panel(c,x-80,y-51,160,106,20,'#123c50ce','#94ffdb',4);c.restore();
   portrait(id,x,y-13,82);txt(c,deck[id][0]+'  '+deck[id][1],x,y+33,20,'#effff6')
  }
 }
 const waiting=phase==='play'&&clock<0;
 const preview=phase==='plan'&&!series||waiting;
 if(!reveal&&phase==='play'&&page!=='king'){
  panel(c,1204,143,431,42,19,waiting?'#236556':'#113147ea','#ffe7bb',2);
  line(waiting?'补阵  '+Math.ceil(-clock)+' 秒    ·    '+waves[biome][wave][0]:'第 '+(wave+1)+' 波    '+waves[biome][wave][0],1420,165,22,410,'#fff3c6')
 }
 if(!reveal&&(preview||phase==='play')){
  const marked=new Set();
  for(const [sec,r,k,col] of script.slice(next,next+3)){
   const delay=sec-clock;if(!preview&&delay>4)break;
   const x=nodeMode()?xs[col??7]:k==='persist'||k==='cluster'?xs[projectedCol(sec)]:k==='t'||k==='pap'||k==='rupture'?xs[col]:k==='special'&&biome===0?xs[4]:k==='special'&&biome===4?xs[projectedCol(sec)]:1546;
   const key=r+'-'+x;if(marked.has(key))continue;marked.add(key);
   const y=ys[r]-(nodeMode()?0:units.some(u=>u.row===r&&xs[u.col]===x)||opening.some(([,col,row])=>row===r&&xs[col]===x)?28:0);
   panel(c,x-104,y-56,208,39,18,k==='special'?'#7e3050':'#18415c','#ffdbac',2);
   txt(c,Math.ceil(delay)+'s  '+(k==='special'?terrain[biome][1]:shortNames[k]),x,y-36,21,'#fff3c6')
  }
 }
 for(const v of fields){
  const a=xs[Math.max(0,v.col-1)]-89,b=xs[Math.min(7,v.col+1)]+89;
  if(v.mucus){airPool(v,a,b);continue}
  panel(c,a,ys[v.row]-58,b-a,116,27,v.slow?'#28a1ff59':'#55eed14d',v.slow?'#3140a1':'#14aa9d',5);
  if(v.slow){fieldArt(c,6,a+66,ys[v.row]-8,97,time+8-v.until,'battle');txt(c,'减速 1/3　'+Math.ceil(v.until-time)+'s',(a+b)/2,ys[v.row]+36,20,'white',5);continue}
  fieldArt(c,4,a+60,ys[v.row]+14,83,time+10-v.until,'battle');
 }
 for(const f of foes)if(f.k==='t'){
  const y=ys[f.row];if(f.kind==='persist'||f.kind==='cluster')zoneArt(f.kind,f.x,y,121,time,time-f.hit);else if(f.pap)airArt('pap',f.x,y,123,time,time-f.hit);else if(f.species==='junction')pic(c,'junction',f.x,y,202,202,0,f.deadline-time<4?2:Math.floor(time*3)%2);
  else pic(c,'tile',f.x,y,193,133);
  pic(c,'marker',f.x-25,y-41,94,21);txt(c,Math.ceil(f.deadline-time)+'s',f.x+54,y-41,23,f.boost?'#76ffe7':'white',5)
 }
 for(const u of units){
  const x=xs[u.col],y=ys[u.row],d=time-u.last,id=deck[u.i][2];
  if(u.i>=19){
   zoneArt(u.i,x,y,121,time,d);
   if(u.i===19&&d<.6){c.save();c.globalAlpha=1-d/.6;ring(c,x,y,34+240*d,'#ffeda1',7);c.restore()}
  }else if(u.i>=17){
   airArt(u.i,x,y,ys.length===6?109:128,time,d);
   if(u.i===18){
    const ready=u.charge<=time;
    panel(c,x+23,y-49,60,32,14,ready?'#086052':'#173b50',ready?'#fff09a':'#79cfdf',3);
    txt(c,ready?'强扫':Math.ceil(u.charge-time)+'s',x+53,y-33,19,ready?'#fff4a3':'#fff')
   }
  }else if(u.i>=15)cryptPortrait(u.i,x,y,120,time,d,u.face);
  else if(u.i===7){
   fieldArt(c,7,x,y,165,time,'battle',u.breakAt?Math.max(0,4+time-u.breakAt):0);
   if(u.breakAt)txt(c,Math.ceil(u.breakAt-time)+'s',x+61,y+34,24,'#fff',6)
  }else actor(c,id,x,y+(u.i===0?-9:3),time+u.row,d<.72?'act':'idle',d/.72,ys.length===6?.72:.9,true,true);
  if(u.i===14&&u.stock)txt(c,'点取 ×'+u.stock,x,y+35,20,'#ffeb83',6);
  if(u.mute>time){
   panel(c,x-65,y-25,130,50,17,'#43245cde');txt(c,'暂停 '+Math.ceil(u.mute-time)+'s',x,y,24,'#ffe78c')
  }else if(u.i===1){
   if(u.charge<=time){
    c.beginPath();c.moveTo(x+4,y-46);c.quadraticCurveTo(x+48,y-86,x+83,y-32);c.strokeStyle='#723804';c.lineWidth=8;c.stroke();c.strokeStyle='#ffe629';c.lineWidth=4;c.stroke();
    raw(c,0,x+81,y-32,33,0,1)
   }else txt(c,Math.ceil(u.charge-time)+'s',x+63,y-32,22,'#ffec75',5)
  }
  if(u.canBrace)pic(c,'shield',x+48,y-28,37,44);
  if(u.i===11&&biome===1&&u.cover>time)txt(c,Math.ceil(u.cover-time)+'s',x+56,y+25,22,'#a6fff2',5);
  if(u.guard>time||u.i===11&&biome===1&&u.cover<=time)pic(c,'shield',x+58,y+23,44,53);
  if(!period[u.i])continue;
  const p=clamp(1-(u.due-time)/(u.interval||period[u.i]));
  panel(c,x-52,y+46,104,10,5,'#183946','#143544',2);
  if(p>.01)panel(c,x-52,y+46,p*104,10,5,u.i===0?'#ffc32a':'#41e9ce','',0)
 }
 if(cervix)for(const f of foes.filter(v=>v.k==='t')){
  const y=ys[f.row],x=f.x;
  if(f.mark){ring(c,x,y,54,'#fff89e',5);txt(c,'★',x-54,y-35,28,'#ffdf4c',4)}
  const label=f.kind==='persist'?'耐久 '+Math.ceil(f.hp/20)+'/2':f.kind==='cluster'&&!f.spread&&!f.mark?'扩展 '+Math.ceil(6-time+f.born)+'s':'';
  if(label)txt(c,label,x,y+41,19,'#fff8db',5);
  txt(c,Math.ceil(f.deadline-time)+'s',x+55,y-39,21,'#fff3a6',5)
 }
 hazardArt();
 const veiled=routesHidden();
 for(const f of foes)if(f.k!=='t'&&f.k!=='film'){
  const y=enemyY(f);
  if(f.k==='plug')airArt('plug',f.x,y,131,time,time-f.hit);
  else if(f.k==='strep'){
   showChain(f,y)
  }
  else if(nodeHP[f.k])nodeFoe(f,y);
  else if(f.k==='f')bannerActor(c,f.x,y,time,'act',time%1.6/1.6,.87);
  else if(f.species){
   const age=time-f.born;
   const frame=f.species==='lobber'?(age<.85?0:age<1.45?1:2):
    f.species==='fork'?(f.switched?2:f.x<950?1:0):
    f.species==='rush'?(isFast(f)?2:Math.floor(age*2)%2):
    [0,1,2,0][Math.floor(age*3)%4];
   oval(c,f.x,y+47,47,8,'#45274640');
   if(f.species==='fork'&&veiled){
    raw(c,13,f.x,y,136,virusPose(age,time-f.hit<.23));
    oval(c,f.x,y-49,19,19,'#183341');txt(c,'?',f.x,y-49,26,'#8ffbe0')
   }else pic(c,f.species,f.x,y+3+Math.sin(5*age)*3,148,148,0,frame)
  }
  else packArt(f.x,y,145,f.k==='g'?Math.ceil(f.hp/15):1,time+f.row*.4,time-f.hit<.23);
  if(f.held>time)drawTether(f,y);
  if(f.hp<f.max){
   panel(c,f.x-42,y+44,84,10,5,'#402536');
   panel(c,f.x-42,y+44,84*f.hp/f.max,10,5,'#ffad40','',0)
  }
  if(f.k==='special'&&!(f.species==='fork'&&veiled)){
   const title={flakes:'带屑',lobber:f.sent?'已投球':'后排干扰',fork:forkTag(f),rush:fieldHit(f)?'黏附中':isFast(f)?'冲刺':'蓄力'}[f.species];
   const tx=Math.max(f.x,65);
   const redirect=crypt&&f.species==='fork'&&!f.bound&&f.leg<gateCols().length;
   panel(c,tx-62,y-(larynx?58:75),124,30,13,redirect?(f.leg?'#075867':'#822f1f'):'#452352');
   txt(c,title,tx,y-(larynx?42:59),20,redirect&&f.leg?'#98fff3':'#fff5ba');
   drawLob(f,y)
  }
  if(f.k==='g'){panel(c,f.x-23,y-64,54,31,15,'#4f174d');txt(c,'×'+Math.ceil(f.hp/15),f.x+4,y-49,20,'#ffefb4')}
 }
 for(const f of foes)if(f.k==='film')drawFilm(f);
 for(const s of shots)if(s.kind==='trace'){zoneArt(20,s.x,s.y,74,time,.35);ring(c,s.x,s.y,29,'#ffdc80',3)}else if(s.kind==='touch'){oval(c,s.x,s.y,13,13,'#00bdbb');oval(c,s.x-3,s.y-4,5,5,'#fff')}else{
  const a=Math.atan2(ys[s.f.row]-s.y,s.f.x-s.x);
  for(let i=1;i<4;i++)oval(c,s.x-15*i*Math.cos(a),s.y-15*i*Math.sin(a),8-i,8-i,'#ffdf5a');
  if(s.kind==='manual')badge(c,2,s.x,s.y,83);else raw(c,0,s.x,s.y,70,0,a+PI/2)
 }
 if(larynx||airDrops.length||airSweeps.length)airMotion();
 if(nodeMode())drawNodeJobs();
 showDocs();
 for(const v of coins){ring(c,v.x,v.y,37,'#fff1a5',5);pic(c,'atp',v.x,v.y,62)}
 for(const a of fx){
  const u=(a.preview||time-a.t)/.78;
  if(a.kind==='eat')portrait(5,a.x,a.y,163,Math.min(2,Math.floor(3*u)));
  if(['guide','nk'].includes(a.kind))actor(c,a.kind==='nk'?10:11,a.x,a.y-16,time,'act',u,.95,false,true);
  if(a.kind==='hit'&&u<.35)pic(c,'impact',a.x-18,a.y,115);
  burst(c,a.x,a.y,u,a.color);if(a.msg)txt(c,a.msg,a.x,a.y-32-29*u,27,a.color,6)
 }
 if(reveal)return revealHud();
 panel(c,102,870,1462,58,26,'#10384bec');
 line(phase==='plan'?'自由布阵':phase==='play'?'第 '+(wave+1)+' / '+waves[biome].length+' 波':'挑战结束',252,900,26,221,'#ffdc87');
 c.save();c.font='bold 23px "Microsoft YaHei",sans-serif';c.fillStyle='#fff7d5';
 c.fillText(tx(time<until?info:sel>=0?deck[sel][3]:phase==='plan'&&!series?planTip():waiting?'补给已到账，留意下一波预告。':label()+'   ·   '+waves[biome][wave][0]),820,900,871);c.restore();
 line('医生 '+docs.filter(v=>v.state==='ready').length+' / '+docs.length,1403,900,26,231,'#ffdf8d');

 if(page==='king')return;
 if(!paused&&phase!=='lost')button(28,145,130,42,'菜单',()=>pause(true),'teal',21);
 if(!paused&&phase==='play'&&wave===waves[biome].length-1&&clock>=-2.5&&clock<.65)lastWaveAlert();
 if(paused||phase==='lost')pauseScreen()
}
function lastWaveAlert(){
 const t=clock+2.5;
 c.save();
 c.globalAlpha=clamp(t*4)*clamp((3.15-t)*3);
 c.translate(836,486);c.scale(1+.055*Math.exp(-3*t)*Math.sin(t*12),1);
 const shade=c.createLinearGradient(-836,0,836,0);
 for(const [n,v] of [[0,'#66162900'],[.22,'#681635ee'],[.5,'#a02334fa'],[.78,'#681635ee'],[1,'#66162900']])shade.addColorStop(n,v);
 c.fillStyle=shade;c.fillRect(-836,-68,1672,136);
 for(const sign of [-1,1]){
  panel(c,-546,sign*65-2,1092,4,2,'#ffd782','',0);
  for(let j=0;j<3;j++){
   const x=sign*(458+j*32+7*Math.sin(t*5));
   c.beginPath();c.moveTo(x+sign*19,-21);c.lineTo(x,0);c.lineTo(x+sign*19,21);
   c.strokeStyle=['#fff7c8','#ffca50','#f47832'][j];c.lineWidth=11;c.stroke()
  }
 }
 txt(c,'一大波敌人即将来袭！',9,1,73,'#fff09c',10);
 c.restore()
}

function drawDebris(){
  for(const b of blocks){
   const x=xs[b.col],y=ys[b.row];
   panel(c,x-85,y-56,170,112,25,'#8b55436b','#964843',3);
   for(let j=0;j<5;j++){c.save();c.translate(x+Math.cos(j*3)*49,y+Math.sin(j*4)*31);c.rotate(j*.7);panel(c,-20,-11,40,22,6,'#ffd69e','#9c5340',3);c.restore()}
   txt(c,'碎屑 '+Math.ceil(b.end-time)+'s',x,y,24,'#fff6cc',6)
  }
}
function drawLob(f,y){
   if(f.species==='lobber'&&!f.sent&&f.target&&units.includes(f.target)){
    const u=f.target,x=xs[u.col],p=clamp((time-f.born-1.45)/2.55);
    const covered=nearbyHelper(u,true);
    ring(c,x,y,60,covered||u.guard>time?'#00dfba':'#ed4345',6);
    txt(c,u.guard>time?'已保护':covered?'辅助 T 掩护':page==='king'?'投球锁定':'点此保护 25',x,y-58,20,'#fff7d6',5);
    if(p<=0)return;
    const bx=lerp(f.x-38,x,p),by=y-29*(1-p)-4*p*(1-p)*Math.min(155,y-192);
    oval(c,bx,by,20,20,'#411f55');oval(c,bx,by,15,15,'#ef677b');txt(c,'!',bx,by,24,'white')
   }
}
