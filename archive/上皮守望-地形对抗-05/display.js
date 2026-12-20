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
  txt(c,(voice()?'发声 · 2、4 路':'呼吸 · 第 3 路')+'　'+Math.ceil(4-time%4)+'s',810,164,24,'#fff1c3',6)
 }else{
  dashed(xs[3],193,xs[3],842);
  panel(c,xs[joint()]-6,191,12,658,6,'#60ffd8','#156352',3);
  txt(c,'交界 '+Math.ceil(7-time%7)+'s',xs[joint()],165,24,'#eaffde',6);
  if(focus)for(let col=0;col<8;col++)panel(c,xs[col]-86,ys[focus.row]-58,172,116,23,'#90ffeb3d','#00aa8c',4)
 }
}
function render(){
 c.drawImage(imgs[grounds[biome]],0,0,1672,941);
 panel(c,-4,-6,1680,143,12,'#10384b');
 panel(c,14,23,201,82,37,'#fff1d2');pic(c,'atp',53,63,56);txt(c,atp+' ATP',145,66,28);
 deck.forEach(([name,cost,id],i)=>{
  const x=left(i);
  panel(c,x,8,194,116,19,sel===i?'#ffe17d':cost>atp?'#cfcccc':'#fff4d9',sel===i?'#fc9c12':'#082639',5);
  if(id===-1){c.save();c.translate(x+51,64);c.rotate(.64);panel(c,-6,-24,12,49,6,'#fdc259','#412435',4);panel(c,-17,-42,34,19,7,'#32b9bd','#18394a',4);panel(c,-9,-37,18,8,4,'#fff4d9','',0);panel(c,-21,10,42,36,[4,4,20,20],'#54d2d2','#153449',4);panel(c,-13,17,7,17,4,'#ddfff3','',0);c.restore();txt(c,'撤回',x+137,63,29)}
  else{raw(c,id,x+49,66,id===12?103:92);txt(c,name,x+137,48,23);pic(c,'atp',x+118,84,26);txt(c,''+cost,x+154,85,24)}
 });
 panel(c,1486,21,164,83,30,'#97efce');txt(c,phase==='plan'?'开战':phase!=='play'?'重试':paused?'继续':'暂停',1568,64,31);
 terrainArt();
 if(sel===3)for(const f of foes.filter(f=>f.k==='t')){for(const a of [f.col-1,f.col,f.col+1])if(a>=0&&a<8)panel(c,xs[a]-89,ys[f.row]-58,178,116,24,'#fffdd921','#ffe350',5)}
 if(sel>=0&&sel!==2&&sel!==4&&sel!==5){
  for(let row=0;row<5;row++)for(let col=0;col<8;col++){
   if(units.some(u=>u.row===row&&u.col===col))continue;
   oval(c,xs[col],ys[row],5,5,'#fffbdeb0')
  }
 }
 const pre=script[next];
 if(phase==='play'&&pre&&pre[0]-clock<4){
  const [,row,k,col]=pre,x=k==='t'?xs[col]:k==='special'&&biome===0?xs[4]:k==='special'&&biome===4?xs[3+Math.floor((time+pre[0]-clock)/7)%3]:1537;
  panel(c,x-86,ys[row]-54,172,38,19,'#813453');txt(c,shortNames[k]+' · '+Math.ceil(pre[0]-clock)+' 秒',x,ys[row]-35,22,'#fffbe0')
 }
 for(const v of fields){
  const a=xs[Math.max(0,v.col-1)]-89,b=xs[Math.min(7,v.col+1)]+89;
  panel(c,a,ys[v.row]-58,b-a,116,27,v.slow?'#28a1ff59':'#55eed14d',v.slow?'#3140a1':'#14aa9d',5);
  if(v.slow){txt(c,'减速 1/3　'+Math.ceil(v.until-time)+'s',(a+b)/2,ys[v.row]+36,20,'white',5);continue}
  raw(c,7,a+36,ys[v.row]+27,77);
 }
 for(const f of foes)if(f.k==='t'){
  const y=ys[f.row];pic(c,'tile',f.x,y,193,133);
  pic(c,'marker',f.x-25,y-41,94,21);txt(c,Math.ceil(f.deadline-time)+'s',f.x+54,y-41,23,f.boost?'#76ffe7':'white',5)
 }
 for(const u of units){
  const x=xs[u.col],y=ys[u.row],d=time-u.last,id=deck[u.i][2];
  actor(c,id,x,y+(u.i===0?-9:3),time+u.row,d<.72?'act':'idle',d/.72,.9,true,true);
  if(u.mute>time){
   panel(c,x-65,y-25,130,50,17,'#43245cde');txt(c,'暂停 '+Math.ceil(u.mute-time)+'s',x,y,24,'#ffe78c')
  }else if(u.i===1){
   if(u.charge<=time){
    c.beginPath();c.moveTo(x+4,y-46);c.quadraticCurveTo(x+48,y-86,x+83,y-32);c.strokeStyle='#723804';c.lineWidth=8;c.stroke();c.strokeStyle='#ffe629';c.lineWidth=4;c.stroke();
    raw(c,0,x+81,y-32,33,0,1)
   }else txt(c,Math.ceil(u.charge-time)+'s',x+63,y-32,22,'#ffec75',5)
  }
  if(u.guard>time)pic(c,'shield',x+58,y+23,44,53);
  const p=clamp(1-(u.due-time)/[9,3,1,5][u.i]);
  panel(c,x-52,y+46,104,10,5,'#183946','#143544',2);
  if(p>.01)panel(c,x-52,y+46,p*104,10,5,u.i===0?'#ffc32a':'#41e9ce','',0)
 }
 for(const f of foes)if(f.k!=='t'){
  const y=enemyY(f);
  if(f.k==='f')bannerActor(c,f.x,y,time,'act',time%1.6/1.6,.87);
  else for(let i=f.hp-1;i>=0;i--){
   const offset=f.hp===1?[0,0]:[[-29,5],[31,14],[9,-30]][i];
   raw(c,13,f.x+offset[0],y+offset[1]+Math.sin(time*5+f.row)*4,f.hp>1?107:142,time-f.hit<.23?2:0,.07*Math.sin(time*3+i))
  }
  if(f.k==='special'){
   const title=['带屑',f.sent?'干扰已发':'后排干扰',f.switched?'已换路':'转至 '+(f.turn+1)+' 路',fieldHit(f)?'黏附中':(specialUpdate(f,0)>1?'冲刺':'蓄力'),''][biome];
   panel(c,f.x-62,y-63,124,30,14,'#452352');txt(c,title,f.x,y-48,19,'#fff5ba');
   if(biome===1&&!f.sent&&f.target&&units.includes(f.target)){
    const u=f.target,x=xs[u.col],p=clamp((time-f.born)/4);
    ring(c,x,y,60,u.guard>time?'#00dfba':'#ed4345',6);
    txt(c,u.guard>time?'已保护':'点此保护 25',x,y-58,20,'#fff7d6',5);
    const bx=lerp(f.x,x,p),by=y-4*p*(1-p)*Math.min(155,y-170);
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
  const u=(time-a.t)/.78;
  if(a.kind==='hit'&&u<.35)pic(c,'impact',a.x-18,a.y,115);
  burst(c,a.x,a.y,u,a.color);if(a.msg)txt(c,a.msg,a.x,a.y-32-29*u,27,a.color,6)
 }
 panel(c,102,870,1462,58,26,'#10384bec');
 txt(c,phase==='plan'?'自由布阵':phase==='play'?'进度 '+next+' / '+script.length:'挑战结束',276,900,26,'#ffdc87');
 txt(c,maps[biome]+'　·　'+terrain[biome][0],822,900,25,'#fff7d5');
 txt(c,'医生 '+docs.filter(v=>v.state==='ready').length+' / 5',1380,900,26,'#ffdf8d');
 if(paused||phase==='done'||phase==='lost'){
  panel(c,451,318,770,282,30,'#103549f0','#ffe5ac',5);
  txt(c,paused?'已暂停':phase==='done'?'守住了！':'防线失守',836,403,52,'#ffe292');
  txt(c,paused?'点击右上角继续':(phase==='lost'?loss:'收集 '+earned+' 枚 ATP')+'　·　点击棋盘重新布阵',836,507,29,'#ffffff')
 }
}
function frame(ms){
 const dt=Math.max(0,Math.min(.08,(ms-previous)/1000));previous=ms;
 update(dt);render();if(!paused)drawGallery(ms*.001);requestAnimationFrame(frame)
}
world.onclick=e=>{if(readyState)place(...point(e))};
world.onpointermove=e=>{if(e.pointerType==='mouse')describe(cardAt(...point(e)))};
world.onpointerleave=()=>describe(sel);
$('#start').onclick=()=>{if(readyState)start()};$('#reset').onclick=()=>{if(readyState)reset()};
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():world.requestFullscreen();
document.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{
 if(!readyState||paused||phase==='done'||phase==='lost')return;
 series++;spawn(chosen,b.dataset.id);tell('第 '+(chosen+1)+' 路出现练习目标。')
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&phase==='play')pause(true)});
maps.forEach((name,i)=>{
 const b=document.createElement('button');b.textContent=(i+1)+'　'+name;
 b.onclick=()=>{if(readyState)menu(i)};$('#biomes').append(b)
});
function rescue(){
 if(phase==='play'||paused||phase==='done'||phase==='lost')return tell('请重新布阵后再试救场。');
 if(docs[chosen].state!=='ready')return tell('这一路医生已出发，试试别的路线。');
 series++;sel=-1;focus=null;
 for(let x of [115,595,995,1420]){
  spawn(chosen,x===995?'g':'p');foes.at(-1).x=x
 }
}
$('#showDoc').onclick=()=>{if(readyState)rescue()};
ready.then(()=>{readyState=true;menu(0);requestAnimationFrame(frame)}).catch(()=>tell('未能加载素材，请保留 assets 文件夹。'));

