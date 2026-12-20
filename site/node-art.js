'use strict';
// Vector sprites are rendered at the same resolution in battle, gallery and portraits.
function nodeArt(k,x,y,w,t,mode='idle'){
 const pulse=Math.sin(t*5),beat=Math.sin(t*8),blink=t%2.8>2.64;
 c.save();c.translate(x,y);c.scale(w/150,w/150);
 const path=(points,fill,edge='#351841',width=4)=>{
  c.beginPath();for(const [i,[a,b]] of points.entries())i?c.lineTo(a,b):c.moveTo(a,b);
  c.closePath();c.fillStyle=fill;c.fill();if(width){c.lineJoin='round';c.strokeStyle=edge;c.lineWidth=width;c.stroke()}
 };
 function paint(a,b,r,light,dark){
  const g=c.createRadialGradient(a-r*.32,b-r*.43,r*.05,a,b,r*1.1);
  g.addColorStop(0,light);g.addColorStop(.63,light);g.addColorStop(1,dark);return g
 }
 function sphere(a,b,r,light,dark,edge='#38163e'){
  oval(c,a,b,r,r,paint(a,b,r,light,dark));ring(c,a,b,r,edge,Math.max(2,r*.088));
  oval(c,a-r*.35,b-r*.58,r*.21,r*.108,'#fffbeacb')
 }
 function linePath(points,color,width){
  c.lineCap='round';c.beginPath();points.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.strokeStyle=color;c.lineWidth=width;c.stroke()
 }
 function face(a,b,mad=false){
  for(const d of [-1,1]){
   const X=a+d*15;
   if(blink||mode==='ouch')linePath([[X-d*4,b+2],[X+d*5,b-1]],'#371635',4);
   else{oval(c,X,b,5.5,9,'#2b1635');oval(c,X-1,b-4,2.2,3,'white')}
   if(mad)linePath([[X-d*7,b-9],[X+d*7,b-16]],'#3c1436',5);
   oval(c,X+d*7,b+12,6,3,'#ff7588')
  }
  if(mode==='rush'||mode==='ouch')oval(c,a,b+12,6,7,'#58143e');
  else{c.beginPath();c.moveTo(a-6,b+9);c.quadraticCurveTo(a,b+16,a+6,b+9);c.strokeStyle='#401331';c.lineWidth=3;c.stroke()}
 }
 const pos=(n,r,angle=0)=>Array.from({length:n},(_,i)=>[r*Math.cos(angle+i*TAU/n),r*Math.sin(angle+i*TAU/n)]);
 if(mode==='ouch')c.rotate(.13*beat);
 if(k==='grain'){
  const phase=t*.85;
  for(const [a,b] of pos(8,42+2*beat,phase))sphere(a,b,12,'#ffe679','#e6780e','#6a2809');
  path(pos(8,43,phase+PI/8),paint(0,0,45,'#ffdc4b','#f57700'),'#582014',5);
  for(let j=0;j<2;j++)oval(c,-17+j*13,-27-j*3,6-j*3,4-j*2,'#fffde0');
  face(-5,2)
 }else if(k==='jet'){
  for(let j=-1;j<2;j++){
   const dy=18*j;
   linePath([[0,dy],[36,dy+beat*6],[65+8*Math.sin(t*9+j),dy-4*pulse]],'#055170',11);
   linePath([[0,dy],[36,dy+beat*6],[65+8*Math.sin(t*9+j),dy-4*pulse]],'#81fbff',6)
  }
  c.rotate(.07*pulse);c.beginPath();c.moveTo(58,0);
  c.bezierCurveTo(8,-26,-38,-70,-58,-14);c.bezierCurveTo(-72,49,-8,57,58,0);
  c.fillStyle=paint(-16,0,48,'#61f2fa','#168de4');c.fill();c.lineWidth=5;c.strokeStyle='#11244d';c.stroke();
  oval(c,-30,-26,10,4,'white');face(-20,1,true)
 }else if(k==='shell'){
  const broken=mode==='broken'||mode==='rush'||mode==='demo'&&t%3>1.65;
  if(broken)for(const j of [-1,0,1])linePath([[15,j*16],[54+beat*10,j*19]],'#ff7524',6);
  sphere(0,0,38,'#ff9668','#db2760');face(-4,0,true);
  if(mode!=='broken')for(let j=0;j<6;j++){
   c.save();c.rotate(j*TAU/6+.065*Math.sin(t*5+j));c.translate(0,broken?-60-6*beat:-37);
   if(broken){c.globalAlpha=.64;c.scale(.36,.46);c.rotate(t*7)}
   path([[-25,0],[-18,-23],[3,-18],[20,-26],[28,3],[3,11]],paint(0,-8,25,'#ff6a46','#ad154a'),'#591737',4);
   linePath([[-15,-15],[0,-10],[12,-14]],'#ffb984',4);c.restore()
  }
 }else if(k==='complex'){
  for(let j=0;j<3;j++){
   c.save();c.rotate(t*.65+j*TAU/3);c.translate(0,-38-3*pulse);
   for(const [s,z] of [['#261648',15],['#f7d4fb',8]]){
    linePath([[0,8],[0,-10],[-13,-23]],s,z);linePath([[0,-10],[13,-23]],s,z)
   }c.restore()
  }
  sphere(0,0,37,'#ff79bb','#a41482');face(-3,1);
  if(mode==='waiting')ring(c,0,0,64+3*pulse,'#fcfbac',3)
 }else if(k==='relay'){
  c.rotate(pulse*.08);
  for(let j=0;j<2;j++){
   const d=j?1:-1;
   for(let i=0;i<3;i++){
    c.save();c.translate(d*30,i*8-9);c.rotate(d*(.18+i*.24+pulse*.2));
    path([[0,13],[d*(38-i*6),-19],[d*(39-i*6),-6],[d*19,13],[0,20]],'#d1fff7','#413071',3);c.restore()
   }
  }
  path(pos(6,42,PI/6),paint(0,0,44,'#d399ff','#7337d8'),'#381660',5);
  path([[-24,-19],[0,-31],[23,-19],[-5,-15]],'#fce9ff','#0000',0);face(0,0)
 }else if(k==='apoptotic'){
  for(let j=0;j<5;j++){
   const a=TAU*j/5+t*.4;sphere(Math.cos(a)*(43+4*pulse),Math.sin(a)*(43+4*pulse),10+j%2*4,'#9caffe','#6a52b9')
  }
  sphere(0,0,44,'#b1baff','#6356d8','#342461');
  for(const [a,b] of [[-17,-7],[12,-15],[9,13]])oval(c,a,b,14,13,'#5f409ba8');
  for(const d of [-1,1])linePath([[d*8,2],[d*14,6],[d*21,2]],'#312048',4);
  oval(c,-1,16,4,3+pulse,'#46224e')
 }
 c.restore()
}
function paintNodeMap(){
 const img=imgs.m2;bg('m2');
 const h=ys[1]-ys[0],top=ys[0]-h/2;
 c.fillStyle='#042f49a8';c.fillRect(0,180,1672,691);
 for(let r=0;r<ys.length;r++){
  const y=ys[r];
  c.drawImage(img,0,190+(r%5)*133,1672,132,0,y-h/2,1672,h);
  c.fillStyle=r%2?'#0156831f':'#ffffff0c';c.fillRect(98,y-h/2,1574,h);
  c.fillStyle='#6a5cff22';c.fillRect(492,y-h/2,188,h);
  c.fillStyle='#ffb02f30';c.fillRect(881,y-h/2,180,h);
  for(let i=0;i<3;i++){
   const x=1540-((time*42+i*156+32*r)%450);
   c.beginPath();c.moveTo(x+11,y-10);c.lineTo(x,y);c.lineTo(x+11,y+10);c.lineWidth=5;c.strokeStyle='#99552965';c.stroke()
  }
 }
 if(top>225){
  line('外周组织的抗原随淋巴流进入。守住金色窦口，别让颗粒漏过左侧。',835,top-43,25,1360,'#fff9d6');
  line('浅蓝区域接应信使    ·    深蓝滤泡收集复合物    ·    金色窦口拦截颗粒',836,top+h*ys.length+43,25,1420,'#c4fff8')
 }
}
function nodeLabels(){
 for(const [x,name,col] of [[nodeMode()&&phase==='plan'?404:338,'T 区','#8efcdb'],[594,'滤泡','#cbc4ff'],[970,'窦口','#ffe4a1']])txt(c,name,x,165,22,col,6);
 if(nodeState.free)txt(c,'调位免费',783,166,20,'#ffffc3',5);
 if(stage>=13)txt(c,'超时 '+nodeState.missed+' / 3',1100,165,21,'#fff1bd',5)
}
function drawNodeJobs(){
 for(const h of nodeState.jobs){
  if(h.done)continue;
  const x=h.x,y=ys[h.row],left=Math.ceil(h.until-time);
  const isB=h.k==='apoptotic';
  if(h.state==='travel'){
   c.save();c.translate(x,y);c.scale(-1,1);raw(c,2,0,0,100,2);c.restore();continue
  }
  const arrive=h.state==='arrived';
  ring(c,x,y,48+Math.sin(time*6)*3,arrive?'#bdffe0':isB?'#ff9e94':'#e2a5ff',5);
  nodeArt(h.k,x,y-6,98,time);
  panel(c,x-73,y+17,146,34,14,arrive?'#007a67':isB?'#66316c':'#5e339f','#fff3bd',2);
  txt(c,(arrive?'点我接应':isB?'胞葬':'派树突')+' '+left+'s',x,y+33,19,'#fffdec')
 }
 for(const a of nodeState.flights){
  const p=clamp((time-a.at)/.55);nodeArt('complex',lerp(a.x,a.tx,p),lerp(a.y,a.ty,p)-55*Math.sin(p*PI),70-32*p,time)
 }
}
function nodeFoe(f,y){
 const moving=f.rushUntil>time||f.k==='jet'&&f.x>xs[4],held=f.arrival&&time-f.arrival<4;
 const t=time-f.born;
 oval(c,f.x,y+39,38,7,'#41213444');
 nodeArt(f.k,f.x,y+Math.sin(t*5)*3,114,t,time-f.hit<.16?'ouch':moving?'rush':f.rushUntil?'broken':held?'waiting':'idle');
 if(held||moving)txt(c,held?'停留 '+Math.ceil(4-time+f.arrival)+'s':'加速',f.x,y-39,18,'#fff9db',5)
}
