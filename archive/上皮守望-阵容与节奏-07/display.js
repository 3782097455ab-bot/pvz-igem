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
 const dashed=(x,y,toX,toY)=>{
  c.save();c.strokeStyle='#fff6d1';c.lineWidth=5;c.setLineDash([8,11]);c.beginPath();c.moveTo(x,y);c.lineTo(toX,toY);c.stroke();c.restore()
 };
 if(biome===0){
  for(const b of blocks){
   const x=xs[b.col],y=ys[b.row];
   panel(c,x-85,y-56,170,112,25,'#8b55436b','#964843',3);
   for(let j=0;j<5;j++){c.save();c.translate(x+Math.cos(j*3)*49,y+Math.sin(j*4)*31);c.rotate(j*.7);panel(c,-20,-11,40,22,6,'#ffd69e','#9c5340',3);c.restore()}
   txt(c,'碎屑 '+Math.ceil(b.end-time)+'s',x,y,24,'#fff6cc',6)
  }
 }else if(biome===1){
  ['T 区','交界','滤泡'].forEach((s,j)=>txt(c,s,xs[j],161,23,'#ccfff0',6));
 }else if(biome===2){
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
function render(){
 if(phase==='pick')return picker();
 c.drawImage(imgs[grounds[biome]],0,0,1672,941);
 panel(c,-4,-6,1680,143,12,'#10384b');
 panel(c,14,23,201,82,37,'#fff1d2');pic(c,'atp',53,63,56);txt(c,atp+' ATP',145,66,28);
 hand();
 panel(c,1486,21,164,83,30,'#97efce');txt(c,phase==='plan'?'开战':phase!=='play'?'重试':paused?'继续':'暂停',1568,64,31);
 terrainArt();
 if(sel===3||sel===8||sel===12)for(const f of foes.filter(f=>f.k==='t')){for(const d of (sel===12?[0]:[-1,0,1])){
   const a=f.col+(sel===3?d:0),r=f.row+(sel===8?d:0);
   if(xs[a]&&ys[r])panel(c,xs[a]-89,ys[r]-58,178,116,24,'#fffdd921','#ffe350',5)
  }}
 if(sel===10&&carrier)ring(c,xs[carrier.col],ys[carrier.row],56,'#b5ff77',6);
 if(sel>=0&&![2,4,5,6,12].includes(sel)){
  for(let row=0;row<5;row++)for(let col=0;col<8;col++){
   if([...units,...blocks].some(u=>u.row===row&&u.col===col))continue;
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
 if(phase==='play'){
  panel(c,1204,143,431,42,19,waiting?'#236556':'#113147ea','#ffe7bb',2);
  txt(c,waiting?'补阵  '+Math.ceil(-clock)+' 秒    ·    '+waves[biome][wave][0]:'第 '+(wave+1)+' 波    '+waves[biome][wave][0]+'    '+next+' / '+script.length,1420,165,22,'#fff3c6')
 }
 if(preview||phase==='play'){
  const marked=new Set();
  for(const [sec,r,k,col] of script.slice(next,next+3)){
   const delay=sec-clock;if(!preview&&delay>4)break;
   const x=k==='t'?xs[col]:k==='special'&&biome===0?xs[4]:k==='special'&&biome===4?xs[projectedCol(sec)]:1546;
   const key=r+'-'+x;if(marked.has(key))continue;marked.add(key);
   const y=ys[r]-(units.some(u=>u.row===r&&xs[u.col]===x)||opening.some(([,col,row])=>row===r&&xs[col]===x)?28:0);
   panel(c,x-104,y-56,208,39,18,k==='special'?'#7e3050':'#18415c','#ffdbac',2);
   txt(c,Math.ceil(delay)+'s  '+(k==='special'?terrain[biome][1]:shortNames[k]),x,y-36,21,'#fff3c6')
  }
 }
 for(const v of fields){
  const a=xs[Math.max(0,v.col-1)]-89,b=xs[Math.min(7,v.col+1)]+89;
  panel(c,a,ys[v.row]-58,b-a,116,27,v.slow?'#28a1ff59':'#55eed14d',v.slow?'#3140a1':'#14aa9d',5);
  if(v.slow){portrait(6,a+48,ys[v.row]-10,104,Math.min(2,Math.floor((time+8-v.until)*4)));txt(c,'减速 1/3　'+Math.ceil(v.until-time)+'s',(a+b)/2,ys[v.row]+36,20,'white',5);continue}
  raw(c,7,a+36,ys[v.row]+27,77);
 }
 for(const f of foes)if(f.k==='t'){
  const y=ys[f.row];if(f.species==='junction')pic(c,'junction',f.x,y,202,202,0,f.deadline-time<4?2:Math.floor(time*3)%2);
  else pic(c,'tile',f.x,y,193,133);
  pic(c,'marker',f.x-25,y-41,94,21);txt(c,Math.ceil(f.deadline-time)+'s',f.x+54,y-41,23,f.boost?'#76ffe7':'white',5)
 }
 for(const u of units){
  const x=xs[u.col],y=ys[u.row],d=time-u.last,id=deck[u.i][2];
  if(u.i===7){
   portrait(7,x,y,164,!u.breakAt?0:u.breakAt-time>1.4?1:2);
   if(u.breakAt)txt(c,Math.ceil(u.breakAt-time)+'s',x+61,y+34,24,'#fff',6)
  }else actor(c,id,x,y+(u.i===0?-9:3),time+u.row,d<.72?'act':'idle',d/.72,.9,true,true);
  if(u.mute>time){
   panel(c,x-65,y-25,130,50,17,'#43245cde');txt(c,'暂停 '+Math.ceil(u.mute-time)+'s',x,y,24,'#ffe78c')
  }else if(u.i===1){
   if(u.charge<=time){
    c.beginPath();c.moveTo(x+4,y-46);c.quadraticCurveTo(x+48,y-86,x+83,y-32);c.strokeStyle='#723804';c.lineWidth=8;c.stroke();c.strokeStyle='#ffe629';c.lineWidth=4;c.stroke();
    raw(c,0,x+81,y-32,33,0,1)
   }else txt(c,Math.ceil(u.charge-time)+'s',x+63,y-32,22,'#ffec75',5)
  }
  if(u.i===11&&biome===1&&u.cover>time)txt(c,Math.ceil(u.cover-time)+'s',x+56,y+25,22,'#a6fff2',5);
  if(u.guard>time||u.i===11&&biome===1&&u.cover<=time)pic(c,'shield',x+58,y+23,44,53);
  if(!period[u.i])continue;
  const p=clamp(1-(u.due-time)/(u.interval||period[u.i]));
  panel(c,x-52,y+46,104,10,5,'#183946','#143544',2);
  if(p>.01)panel(c,x-52,y+46,p*104,10,5,u.i===0?'#ffc32a':'#41e9ce','',0)
 }
 for(const f of foes)if(f.k!=='t'){
  const y=enemyY(f);
  if(f.k==='f')bannerActor(c,f.x,y,time,'act',time%1.6/1.6,.87);
  else if(f.species){
   const age=time-f.born;
   const frame=f.species==='lobber'?(age<.85?0:age<1.45?1:2):
    f.species==='fork'?(f.switched?2:f.x<950?1:0):
    f.species==='rush'?(isFast(f)?2:Math.floor(age*2)%2):
    [0,1,2,0][Math.floor(age*3)%4];
   oval(c,f.x,y+47,47,8,'#45274640');
   pic(c,f.species,f.x,y+3+Math.sin(5*age)*3,148,148,0,frame)
  }
  else for(let i=f.hp-1;i>=0;i--){
   const offset=f.hp===1?[0,0]:[[-29,5],[31,14],[9,-30]][i];
   raw(c,13,f.x+offset[0],y+offset[1]+Math.sin(time*5+f.row)*4,f.hp>1?107:142,time-f.hit<.23?2:0,.07*Math.sin(time*3+i))
  }
  if(f.k==='special'){
   const title={flakes:'带屑',lobber:f.sent?'已投球':'后排干扰',fork:f.bound?'原路前进':f.switched?'已换路':'转至 '+(f.turn+1)+' 路',rush:fieldHit(f)?'黏附中':isFast(f)?'冲刺':'蓄力'}[f.species];
   const tx=Math.max(f.x,65);
   panel(c,tx-62,y-78,124,27,13,'#452352');txt(c,title,tx,y-64,18,'#fff5ba');
   if(f.species==='lobber'&&!f.sent&&f.target&&units.includes(f.target)){
    const u=f.target,x=xs[u.col],p=clamp((time-f.born-1.45)/2.55);
    const covered=nearbyHelper(u,true);
    ring(c,x,y,60,covered||u.guard>time?'#00dfba':'#ed4345',6);
    txt(c,u.guard>time?'已保护':covered?'辅助 T 掩护':'点此保护 25',x,y-58,20,'#fff7d6',5);
    if(p<=0)continue;
    const bx=lerp(f.x-38,x,p),by=y-29*(1-p)-4*p*(1-p)*Math.min(155,y-192);
    oval(c,bx,by,20,20,'#411f55');oval(c,bx,by,15,15,'#ef677b');txt(c,'!',bx,by,24,'white')
   }
  }
  if(f.k==='g'){panel(c,f.x-23,y-64,54,31,15,'#4f174d');txt(c,'×'+f.hp,f.x+4,y-49,20,'#ffefb4')}
 }
 for(const s of shots)if(s.kind==='touch'){oval(c,s.x,s.y,13,13,'#00bdbb');oval(c,s.x-3,s.y-4,5,5,'#fff')}else{
  const a=Math.atan2(ys[s.f.row]-s.y,s.f.x-s.x);
  for(let i=1;i<4;i++)oval(c,s.x-15*i*Math.cos(a),s.y-15*i*Math.sin(a),8-i,8-i,'#ffdf5a');
  raw(c,0,s.x,s.y,78,0,a+PI/2)
 }
 showDocs();
 for(const v of coins){ring(c,v.x,v.y,37,'#fff1a5',5);pic(c,'atp',v.x,v.y,62)}
 for(const a of fx){
  const u=(a.preview||time-a.t)/.78;
  if(a.kind==='eat')portrait(5,a.x,a.y,163,Math.min(2,Math.floor(3*u)));
  if(['guide','nk'].includes(a.kind))actor(c,a.kind==='nk'?10:11,a.x,a.y-16,time,'act',u,.95,false,true);
  if(a.kind==='hit'&&u<.35)pic(c,'impact',a.x-18,a.y,115);
  burst(c,a.x,a.y,u,a.color);if(a.msg)txt(c,a.msg,a.x,a.y-32-29*u,27,a.color,6)
 }
 panel(c,102,870,1462,58,26,'#10384bec');
 txt(c,phase==='plan'?'自由布阵':phase==='play'?'第 '+(wave+1)+' / 3 波':'挑战结束',276,900,26,'#ffdc87');
 c.save();c.font='bold 23px "Microsoft YaHei",sans-serif';c.fillStyle='#fff7d5';
 c.fillText(time<until?info:sel>=0?deck[sel][3]:phase==='plan'&&!series?planTip():waiting?'补给已到账，留意下一波预告。':maps[biome]+'　·　'+(tacticId()<0?'自选阵容':tactics[biome][tacticId()][0])+'　·　关键操作 '+links+' 次',820,900,871);c.restore();
 txt(c,'医生 '+docs.filter(v=>v.state==='ready').length+' / 5',1380,900,26,'#ffdf8d');
 if(paused||phase==='done'||phase==='lost'){
  panel(c,405,292,862,344,30,'#103549f5','#ffe5ac',5);
  if(paused){panel(c,650,475,370,80,24,'#ace8d9');txt(c,'结束本局，重新选卡',835,515,29,'#163849')}
  txt(c,paused?'已暂停':phase==='done'?'守住了！':'防线失守',836,365,52,'#ffe292');
  if(!paused){
   txt(c,phase==='lost'?'第 '+(wave+1)+' 波  ·  '+loss:(practice?'含练习  ·  ':'')+'守住三波  ·  剩余医生 '+docs.filter(v=>v.state==='ready').length+' / 5',836,430,27,'#fff4eb');
   txt(c,(tacticId()<0?'自选阵容':tactics[biome][tacticId()][0])+'   ·   关键操作 '+links+' 次   ·   拾取 '+earned*25+' ATP   ·   补给 '+bonus+' ATP',836,482,23,'#afefdd');
   panel(c,489,531,315,70,18,'#265367','#78cdb4',2);txt(c,'原阵容再来',647,566,27,'#ecfff3');
   panel(c,842,531,342,70,18,'#8deacf');txt(c,'换一套打法',1013,566,27,'#143a41')
  }
 }
}
let lastGallery=-100;
const sheetList=[...species,'engulf','iga','barrier'];
const clips=sheetList.map((key,i)=>{
 const div=document.createElement('div');div.className='card';
 const label=i<5?terrain[i][1]:deck[i][0];
 const tip=['留下禁放碎屑','投球干扰最后方','在岔口换路','沿亮线加速','亮线出现感染格','伪足包住目标','展开黏附区','接触、阻拦、开裂'][i];
 div.innerHTML='<canvas width="440" height="254" aria-label="'+label+'"></canvas><strong>'+label+'</strong><small>'+tip+'</small><a target="_blank" href="'+files[key]+'">三帧原画 ↗</a>';
 $('#sheets').append(div);return div.firstChild.getContext('2d')
});
function drawSheets(t){
 clips.forEach((g,i)=>{
  g.clearRect(0,0,440,254);const key=sheetList[i],sz=i===4?371:291;
  pic(g,key,220,127,sz,sz,0,[0,0,1,2,2][Math.floor(t*2.6)%5])
 })
}
function frame(ms){
 const dt=Math.max(0,Math.min(.08,(ms-previous)/1000));previous=ms;
 animTime=ms*.001;update(dt);render();if(!document.hidden&&ms-lastGallery>75){drawGallery(animTime);drawSheets(animTime);lastGallery=ms}requestAnimationFrame(frame)
}
document.addEventListener('keydown',e=>{
 if(!readyState||e.repeat||phase==='pick'||e.target?.tagName==='BUTTON')return;
 if(e.code==='Space'&&phase==='play'){e.preventDefault();pause(!paused)}
 if(e.key==='Escape'){sel=-1;carrier=null;focus=null}
});
world.onclick=e=>{if(readyState)place(...point(e))};
world.onpointermove=e=>{if(e.pointerType==='mouse'){hover=cardAt(...point(e));describe(hover)}};
world.onpointerleave=()=>{hover=-1;describe(sel)};
$('#start').onclick=()=>{if(readyState)start()};$('#reset').onclick=()=>{if(readyState)openPicker()};
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():world.requestFullscreen();
document.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{
 if(!readyState||phase!=='plan'||paused)return;
 series++;spawn(chosen,b.dataset.id);tell('第 '+(chosen+1)+' 路出现练习目标。')
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&(phase==='play'||phase==='plan'&&series))pause(true)});
maps.forEach((name,i)=>{
 const b=document.createElement('button');b.textContent=(i+1)+'　'+name;
 b.onclick=()=>{if(readyState)menu(i)};$('#biomes').append(b)
});
function rescue(){
 if(phase!=='plan'||paused)return tell('请在布阵阶段试救场。');
 if(docs[chosen].state!=='ready')return tell('这一路医生已出发，试试别的路线。');
 series++;sel=-1;focus=null;
 for(let x of [115,595,995,1420]){
  spawn(chosen,x===995?'g':'p');foes.at(-1).x=x
 }
}
$('#showDoc').onclick=()=>{if(readyState)rescue()};
ready.then(()=>{readyState=true;menu(0);requestAnimationFrame(frame)}).catch(()=>tell('未能加载素材，请保留 assets 文件夹。'));

