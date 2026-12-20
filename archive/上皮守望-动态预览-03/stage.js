'use strict';
const world=$('#world'),c=world.getContext('2d'),X=[203,399,593,780,970,1165,1355,1552],Y=[254,389,522,656,792];
const decks=[[0,1,6,7],[2,3,4,8,9,0],[0,1,5,7,10],[0,1,6,10,11],[0,1,5,7,10,11]];
const hints=['表层更新　·　第五列的方框标出基底接触点','两区协作　·　左三列提供支援，右五列守住上皮','隐窝岔口　·　第四列连接五路，远端由驻留细胞响应','喉部声带　·　注意两侧边缘与中央开口','新旧交界　·　虚线保留旧位置，亮线标出本轮位置'];
// x and y are zero-based grid indices. Type t, u, n, q mark stationary targets.
const setups=[
 [[6,0,2],[7,1,0],[1,3,3],[1,2,1],[0,4,0],[0,4,2],[0,3,4],[0,5,1]],
 [[2,0,0],[3,1,1],[4,2,1],[8,2,3],[9,0,4],[2,0,2],[1,4,3],[0,4,0],[0,5,2],[0,5,4]],
 [[6,0,2],[1,2,1],[5,5,0],[5,5,4],[10,3,3],[0,4,1],[0,4,2],[7,1,3]],
 [[11,1,0],[1,3,1],[10,3,3],[0,4,0],[0,4,4],[6,1,4],[0,5,1]],
 [[1,2,0],[5,4,3],[10,3,1],[7,1,2],[11,2,4],[0,4,0],[0,5,2],[0,5,4]]
];
const targets=[[[4,3,'u'],[3,1,'t']],[[5,3,'t']],[[5,0,'t'],[4,3,'n'],[5,4,'t'],[3,0,'q']],[[4,1,'t'],[4,3,'n'],[3,4,'q']],[[4,3,'t'],[4,1,'n'],[4,4,'q']]];
let map=1,time=0,paused=false,clean=false,energy=125,sel=-1,extras=[],drops=[],lastCollect=-50,wave=-50,production=-50,schedule=0,seed=0,flash='',until=0;
let finished=false,playing=false;
const portrait=$('#portrait').getContext('2d');
let focusTime=0,focusClip=-1;
const focusButtons=[];
for(const [idx,title] of [[-1,'全部'],[0,'待机'],[1,'挥旗'],[4,'受击'],[5,'退场'],[6,'入场']]){
 const btn=document.createElement('button');btn.textContent=title;
 btn.classList.toggle('on',idx===focusClip);
 btn.onclick=()=>{focusClip=idx;focusTime=0;focusButtons.forEach(b=>b.classList.toggle('on',b===btn));pause(false)};
 $('#focusTools').append(btn);focusButtons.push(btn)
}
function drawFocus(){
 const clip=bannerAtlas.cue[focusClip];
 closeup(portrait,clip?clip.start+focusTime%(clip.end-clip.start):focusTime)
}
function pause(v){paused=v;$('#freeze').textContent=paused?'继续':'暂停'}
function chooseMap(i){
 map=i;time=0;focusTime=0;modeStart=0;cards.forEach(a=>a.start=-50);wave=-50;production=-50;sel=-1;energy=125;extras=[];drops=[];schedule=0;seed=0;until=-1;lastCollect=-50;finished=false;
 $('#hint').textContent=hints[i];$('#status').textContent='';
 document.querySelectorAll('#maps button').forEach((b,j)=>b.classList.toggle('on',i===j));
 if(clean)toggleMap();pause(false)
}
function toggleMap(){clean=!clean;$('#clean').textContent=clean?'显示战斗':'只看地图'}
function message(s){flash=s;until=time+2.5;$('#status').textContent=s}
maps.forEach((name,i)=>{
 const b=document.createElement('button');b.textContent=(i+1)+'  '+name;b.onclick=()=>chooseMap(i);$('#maps').append(b);
 if(i){const a=document.createElement('a');a.target='_blank';a.href=files[grounds[i]];a.innerHTML='<img src="'+a.href+'" alt="'+name+'"><b>0'+(i+1)+'　'+name+'</b>';$('#atlas').append(a)}
});
function run(){if(clean)toggleMap();pause(false)}
function summon(){run();wave=time;finished=true;message('旗手发出信号，五路接连进场。')}
$('#end').onclick=summon;$('#produce').onclick=()=>{run();production=time;drop(true)};
$('#clean').onclick=toggleMap;$('#freeze').onclick=()=>pause(!paused);$('#reset').onclick=()=>chooseMap(map);
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():world.requestFullscreen();
function drop(mito){
 const col=(seed*3+1)%7,row=[4,2,0,3,1][seed%5];seed++;
 drops.push({mito,born:time+(mito?.56:0),destX:mito?333+seed%3*123:X[col]+26,destY:mito?221:Y[row]-9,grab:null})
}
function collect(d){if(d.grab!=null||time<d.born)return;d.grab=time;d.gx=d.x;d.gy=d.y}
function update(){
 if(time>=schedule){
  if(schedule%6===0)drop(false);
  if(schedule%9===3){production=time;drop(true)}
  schedule+=3
 }
 if(!finished&&time>=16)summon();
 if(time-wave>15&&finished)wave=-50;
 if(time>until&&$('#status').textContent)$('#status').textContent='';
 drops=drops.filter(d=>{
  const age=time-d.born;
  if(age<0)return true;
  if(d.grab!==null){
   const u=clamp((time-d.grab)/.54);
   d.x=lerp(d.gx,115,u*u);d.y=lerp(d.gy,55,u)-110*Math.sin(PI*u);
   if(u>=1){energy+=25;lastCollect=time;return false}
  }else{
   const u=clamp(age/(d.mito?.96:2.65));
   d.x=d.mito?lerp(290,d.destX,u):d.destX+18*Math.sin(u*TAU);
   d.y=lerp(d.mito?88:120,d.destY,d.mito?u:u*u)-(d.mito?67*Math.sin(PI*u):0)+4*Math.sin(5*age);
   if(age>8.5)return false;
  }
  return true
 })
}
function light(x,y,r,col){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');oval(c,x,y,r,r,g)
}
function drawDrops(){
 for(const d of drops){
  const age=time-d.born;if(age<0)continue;c.save();
  if(d.grab===null&&age>7)c.globalAlpha=.65+.3*Math.sin(age*13);
  const s=d.grab===null?67+4*Math.sin(age*6):67-55*(time-d.grab);
  light(d.x,d.y,s*1.06,'#ffef75');ring(c,d.x,d.y,s*.57,'#fff7ad',3);pic(c,'atp',d.x,d.y,s,s,.16*Math.sin(age*3));c.restore()
 }
 if(time-lastCollect<.7){const u=(time-lastCollect)/.7;burst(c,126,79,u,'#ffdb25');txt(c,'+25',138,152-u*39,32,'#ffda37',7)}
}
function cardX(j){return 365+j*141}
function hud(){
 const g=c.createLinearGradient(0,0,0,119);g.addColorStop(0,'#12617a');g.addColorStop(1,'#092b3e');
 panel(c,-10,-14,1692,124,18,g);
 panel(c,16,18,219,75,37,'#fff2d4');pic(c,'atp',50,53,62);txt(c,'ATP '+energy,153,55,30);
 raw(c,12,296,44,119,time-production<.68?(time-production<.24?1:2):0);
 decks[map].forEach((id,j)=>{
  const x=cardX(j);panel(c,x,4,130,112,18,sel===id?'#ffd05d':'#fff4de');
  if(sel===id)panel(c,x+6,10,118,100,13,'#fff1b3','#ef9622',4);
  raw(c,id,x+65,40,Math.min(102,sizes[id]*.629));
  pic(c,'atp',x+44,96,25);txt(c,costs[id]+'',x+82,97,24)
 });
 const active=time-wave<15;
 panel(c,1224,16,350,77,36,active?'#ffcd9b':'#fff2d4');txt(c,maps[map],1353,55,31);txt(c,active?'末波':'0'+(map+1),1514,55,29,active?'#b82a27':'#037981');
 panel(c,1590,17,70,75,33,'#fff2d4');txt(c,paused?'▶':'Ⅱ',1625,54,34);
 if(sel!==-1){panel(c,cardX(decks[map].indexOf(sel))-27,122,184,44,15,'#0c3f51');txt(c,names[sel],cardX(decks[map].indexOf(sel))+65,145,20,'#fff4bf')}
}
function line(x,y,a,b,col,w,dash=[]){
 c.save();c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.setLineDash(dash);c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke();c.restore()
}
function terrain(){
 const t=time;
 for(const y of Y)pic(c,'shield',53,y,54,60);
 if(map===0){
  for(let i=0;i<4;i++){const u=(t*.29+i*.2)%1;c.save();c.globalAlpha=Math.sin(PI*u);oval(c,1321+Math.sin(i*7)*47+u*100,221-u*90,16,5,'#fff2b8');c.restore()}
 }else if(map===1){
  ['T 区','交界','滤泡'].forEach((s,j)=>{panel(c,X[j]-49,136,98,38,19,'#104363dd','#a1f6da',2);txt(c,s,X[j],156,22,'#fff7d9')});
  for(let k=0;k<3;k++){const u=(t*.42+k/3)%1;oval(c,223+u*354,389-26*Math.sin(PI*u),7,7,'#ffdf61')}
 }else if(map===2){
  line(X[3],Y[0],X[3],Y[4],'#ffffffba',6,[9,12]);
  Y.forEach((y,i)=>{oval(c,X[3],y,16,16,'#073e53');oval(c,X[3],y,10,10,i===Math.floor(t)%5?'#ffde54':'#72ffdd')})
 }else if(map===3){
  const voice=t%8>4;
  for(let j=0;j<2;j++){
   c.beginPath();for(let x=142;x<1670;x+=4)c.lineTo(x,516+(j?1:-1)*(voice?49:19)+(voice?10:3)*Math.sin(x/35+t*9));
   c.strokeStyle=voice?'#ffd679':'#73ede5';c.lineWidth=3;c.stroke()
  }
  txt(c,voice?'发声':'呼吸',208,517,26,'#ecfffa',4)
 }else{
  line(780,193,780,850,'#fff6da',6,[10,13]);
  const x=X[3+Math.floor(t/5)%3];
  line(x,197,x,849,'#046764b0',9);line(x,197,x,849,'#afffe7',4);
  txt(c,'现交界',x,157,24,'#fff8d3',6)
 }
}
function target(x,y,type,phase){
 const calm=type==='q',bar=type==='n'||calm;
 if(type==='u')pic(c,'basal',x,y,188,132);
 if(phase>3.9)return;
 c.save();c.globalAlpha=clamp((3.9-phase)/.62);
 if(!calm)pic(c,'tile',x,y,196,138);
 if(bar){
  panel(c,x-49,y-42,98,32,10,'#123547');panel(c,x-42,y-37,calm?29:83,9,4,'#ff9b33','',0);panel(c,x-42,y-24,calm?83:29,9,4,'#66deff','',0)
 }else pic(c,'marker',x,y-42,86,20);
 c.restore();
 if(!calm&&phase>3.1)burst(c,x,y,(phase-3.1)/.8,'#ff8062')
}
function fight(){
 const t=time,phase=(t+1)%5.7;
 for(const [a,b,k]of targets[map])target(X[a],Y[b],k,phase);
 for(const [id,a,b]of setups[map]){
  const x=X[a],y=Y[b],contact=[1,5,10].includes(id);
  let z=contact?phase-2.6:(t+id*.9+b*.63)%5.6-2.2;
  if(id===0)continue;
  if(contact&&z>.28&&z<.8){
   const mark=targets[map].find(([tx,ty,type])=>ty===b&&type!=='q'&&Math.abs(a-tx)<=1);
   if(mark&&mark[0]!==a)for(let k=0;k<3;k++){let u=clamp((z-.28-k*.055)*3.1);oval(c,lerp(x+47,X[mark[0]],u),y-23*Math.sin(u*PI)+k*6,7,7,hues[id])}
  }
  actor(c,id,x,y,t+a*1.17+b,z>=0&&z<1.22?'act':'idle',z/1.22)
 }
 for(const [id,a,b]of extras)actor(c,id,X[a],Y[b],t,t%4<1?'act':'idle',t%4);
 const w=t-wave, active=w>=0&&w<15;
 for(let b=0;b<5;b++){
  const a=setups[map].find(s=>s[0]===0&&s[2]===b)?.[1];
  const end=a===undefined?null:X[a],z=(t+.84+b*1.34)%7.85;
  if(end!==null&&(z<5.74||active))actor(c,0,end,Y[b],t+b,z>5?'act':'idle',clamp((z-5)/.75));
  if(!active){
   if(map===3&&b===2)continue;
   const dest=end===null?1010:end+75;
   const x=lerp(1676,dest,clamp(z/5.35));
   if(z<6.2)actor(c,13,x,Y[b],t+b,z<5.34?'idle':z<5.73?'hit':'out',z<5.73?(z-5.34)/.39:(z-5.73)/.47);
   if(end===null&&z>=4.85&&z<=5.78)raw(c,0,x-43,Y[b],88,0,1.1);
   if(b===1&&z>1.5&&z<7.7){
    const v=z-1.5,xx=lerp(1676,dest,clamp(v/5.35));
    actor(c,13,xx,Y[b],t+3,v<5.34?'idle':v<5.73?'hit':'out',v<5.73?(v-5.34)/.39:(v-5.73)/.47,.91);
    if(v>=4.85&&v<=5.78)raw(c,0,xx-44,Y[b],88,0,1.1);
   }
  }
 }
 if(active)finalWave(w)
}
function finalWave(w){
 const lane=map===3?1:2;
 if(w<2.15){panel(c,588,127,496,60,28,'#ae2443','#ffe394',4);txt(c,'末波来袭　守住防线！',836,158,34,'#fffae8')}
 if(w<9.8){
  const x=1720-94*Math.min(w,8.8)-101*clamp(w/1.45);
  if(w>=8.34&&w<9.05)raw(c,0,x-62,Y[lane],95,0,1.04);actor(c,14,x,Y[lane],time,w>=8.8?'out':w>=8.34?'hit':w%2<1.25?'act':'idle',w>=8.8?w-8.8:w>=8.34?(w-8.34)/.46:w%2/1.25,1)
 }
 for(let j=0;j<3;j++)for(let b=0;b<5;b++){
  const age=w-1.06-b*.29-j*1.5-(b===lane-1?1.48:0);
  if(age<0||age>=9.04)continue;
  const x=1724-Math.min(8.2,age)*(87+6*(b%3));
  actor(c,13,x,Y[b],time+b+j,age>8.55?'out':age>8.2?'hit':'idle',age>8.55?(age-8.55)/.49:(age-8.2)/.35,.9);
  if(age>7.71&&age<8.62)raw(c,0,x-44,Y[b],90,0,1.02)
 }
}
function render(){
 c.drawImage(imgs[grounds[map]],0,0,1672,941);
 if(!clean){terrain();fight();hud();drawDrops()}
}
world.onclick=e=>{
 const r=world.getBoundingClientRect(),s=Math.min(r.width/1672,r.height/941),x=(e.clientX-r.left-r.width/2)/s+836,y=(e.clientY-r.top-r.height/2)/s+470.5;
 if(clean)return;
 if(y<115&&x>1585){pause(!paused);return}
 if(paused)return;
 const item=drops.find(d=>d.grab===null&&Math.hypot(x-d.x,y-d.y)<53);
 if(item){collect(item);return}
 if(y<120){
  if(x>236&&x<357){$('#produce').click();return}
  const id=decks[map][Math.floor((x-365)/141)];if(id!=null){sel=sel===id?-1:id;message(sel<0?'已取消选择':names[id]+'　·　点击空格试放')}return
 }
 const a=X.findIndex(v=>Math.abs(v-x)<98),b=Y.findIndex(v=>Math.abs(v-y)<68);
 if(sel<0||a<0||b<0)return;
 if(energy<costs[sel])return message('ATP 不足，点击金色图标收集。');
 if((map===3&&b===2)||[...extras,...setups[map]].some(p=>p[1]===a&&p[2]===b)||targets[map].some(p=>p[0]===a&&p[1]===b))return message('这里已有目标或无法试放，换一个空格。');
 energy-=costs[sel];extras.push([sel,a,b]);message(names[sel]+' 已试放，消耗 '+costs[sel]+' ATP。');sel=-1
};
let previous=0,drawn=-1;
function tick(ms){
 const dt=Math.min(.09,(ms-previous)/1000);previous=ms;
 if(window.filming){requestAnimationFrame(tick);return}if(!paused){time+=dt;focusTime+=dt;update()}
 if(drawn!==time){drawFocus();drawGallery(time);drawn=time}
 render();requestAnimationFrame(tick)
}
ready.then(()=>{chooseMap(1);playing=true;requestAnimationFrame(tick)}).catch(err=>{$('#hint').textContent='读取素材失败，请保留 assets 文件夹。';console.error(err)});
