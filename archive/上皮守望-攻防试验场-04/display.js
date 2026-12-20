'use strict';
function render(){
 c.drawImage(imgs.bg,0,0,1672,941);
 panel(c,-4,-6,1680,143,12,'#10384b');
 panel(c,14,23,201,82,37,'#fff1d2');pic(c,'atp',53,63,56);txt(c,atp+' ATP',145,66,28);
 deck.forEach(([name,cost,id],i)=>{
  const x=left(i);
  panel(c,x,8,194,116,19,sel===i?'#ffe17d':cost>atp?'#cfcccc':'#fff4d9',sel===i?'#fc9c12':'#082639',5);
  if(id===-1){c.save();c.translate(x+51,64);c.rotate(.64);panel(c,-6,-24,12,49,6,'#fdc259','#412435',4);panel(c,-17,-42,34,19,7,'#32b9bd','#18394a',4);panel(c,-9,-37,18,8,4,'#fff4d9','',0);panel(c,-21,10,42,36,[4,4,20,20],'#54d2d2','#153449',4);panel(c,-13,17,7,17,4,'#ddfff3','',0);c.restore();txt(c,'撤回',x+137,63,29)}
  else{raw(c,id,x+49,66,id===12?103:92);txt(c,name,x+137,48,23);pic(c,'atp',x+118,84,26);txt(c,''+cost,x+154,85,24)}
 });
 panel(c,1486,21,164,83,30,'#97efce');txt(c,phase==='plan'?'开战':phase!=='play'?'重试':paused?'继续':'暂停',1568,64,31);
 if(sel===3)for(const f of foes.filter(f=>f.k==='t')){for(const a of [f.col-1,f.col,f.col+1])if(a>=0&&a<8)panel(c,xs[a]-89,ys[f.row]-58,178,116,24,'#fffdd921','#ffe350',5)}
 if(sel>=0&&sel!==2&&sel!==4&&sel!==5){
  for(let row=0;row<5;row++)for(let col=0;col<8;col++){
   if(units.some(u=>u.row===row&&u.col===col))continue;
   oval(c,xs[col],ys[row],5,5,'#fffbdeb0')
  }
 }
 ys.forEach((y,r)=>{panel(c,21,y-31,64,62,21,r===chosen?'#ffdf83':'#fcf5d9');txt(c,(r+1)+'',53,y,32)});
 const pre=script[next];
 if(phase==='play'&&pre&&pre[0]-clock<4){
  const [,row,k,col]=pre,x=k==='t'?xs[col]:1537;
  panel(c,x-86,ys[row]-54,172,38,19,'#813453');txt(c,({p:'单颗',g:'三颗',f:'旗手',t:'感染格',d:'双颗'})[k]+' · '+Math.ceil(pre[0]-clock)+' 秒',x,ys[row]-35,22,'#fffbe0')
 }
 for(const v of fields){
  const a=xs[Math.max(0,v.col-1)]-89,b=xs[Math.min(7,v.col+1)]+89;
  panel(c,a,ys[v.row]-58,b-a,116,27,'#55eed14d','#14aa9d',5);
  raw(c,7,a+36,ys[v.row]+27,77);
 }
 for(const f of foes)if(f.k==='t'){
  const y=ys[f.row];pic(c,'tile',f.x,y,193,133);
  pic(c,'marker',f.x-25,y-41,94,21);txt(c,Math.ceil(f.deadline-time)+'s',f.x+54,y-41,23,f.boost?'#76ffe7':'white',5)
 }
 for(const u of units){
  const x=xs[u.col],y=ys[u.row],d=time-u.last,id=deck[u.i][2];
  actor(c,id,x,y+(u.i===0?-9:3),time+u.row,d<.72?'act':'idle',d/.72,.9,true,true);
  const p=clamp(1-(u.due-time)/[9,3,1,5][u.i]);
  panel(c,x-52,y+46,104,10,5,'#183946','#143544',2);
  if(p>.01)panel(c,x-52,y+46,p*104,10,5,u.i===0?'#ffc32a':'#41e9ce','',0)
 }
 for(const f of foes)if(f.k!=='t'){
  const y=ys[f.row];
  if(f.k==='f')bannerActor(c,f.x,y,time,'act',time%1.6/1.6,.87);
  else for(let i=f.hp-1;i>=0;i--){
   const offset=f.hp===1?[0,0]:[[-29,5],[31,14],[9,-30]][i];
   raw(c,13,f.x+offset[0],y+offset[1]+Math.sin(time*5+f.row)*4,f.hp>1?107:142,time-f.hit<.23?2:0,.07*Math.sin(time*3+i))
  }
  if(f.k==='g'){panel(c,f.x-23,y-64,54,31,15,'#4f174d');txt(c,'×'+f.hp,f.x+4,y-49,20,'#ffefb4')}
 }
 for(const s of shots)if(s.kind==='touch'){oval(c,s.x,s.y,13,13,'#00bdbb');oval(c,s.x-3,s.y-4,5,5,'#fff')}else{
  const a=Math.atan2(ys[s.f.row]-s.y,s.f.x-s.x);
  for(let i=1;i<4;i++)oval(c,s.x-15*i*Math.cos(a),s.y-15*i*Math.sin(a),8-i,8-i,'#ffdf5a');
  raw(c,0,s.x,s.y,78,0,a+PI/2)
 }
 for(const v of coins){ring(c,v.x,v.y,37,'#fff1a5',5);pic(c,'atp',v.x,v.y,62)}
 for(const a of fx){
  const u=(time-a.t)/.78;
  if(a.kind==='hit'&&u<.35)pic(c,'impact',a.x-18,a.y,115);
  burst(c,a.x,a.y,u,a.color);if(a.msg)txt(c,a.msg,a.x,a.y-32-29*u,27,a.color,6)
 }
 panel(c,102,870,1462,58,26,'#10384bec');
 txt(c,phase==='plan'?'自由布阵':phase==='play'?'进度 '+next+' / '+script.length:'挑战结束',276,900,26,'#ffdc87');
 txt(c,phase==='plan'?'点格放置，开战后开始计时':'抗体拦颗粒　·　效应 T 清感染格',822,900,25,'#fff7d5');
 txt(c,'失守 '+miss+' / 3',1380,900,26,'#ffdf8d');
 if(paused||phase==='done'||phase==='lost'){
  panel(c,451,318,770,282,30,'#103549f0','#ffe5ac',5);
  txt(c,paused?'已暂停':phase==='done'?'守住了！':'防线失守',836,403,52,'#ffe292');
  txt(c,paused?'点击右上角继续':'收集 '+earned+' 枚 ATP　·　点击棋盘重新布阵',836,507,29,'#ffffff')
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
ready.then(()=>{readyState=true;reset();requestAnimationFrame(frame)}).catch(()=>tell('未能加载素材，请保留 assets 文件夹。'));
