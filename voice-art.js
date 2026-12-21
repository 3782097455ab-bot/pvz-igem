'use strict';
const voiceFacts=[
 '吸气时声带分开。发声时两侧声带靠近，在气流作用下振动。',
 '杯状细胞分泌黏液，帮助捕捉颗粒。声门下也有这样的细胞。',
 '黏液积聚可能堵塞气道。黏液栓属于分泌物，和病毒不同。',
 '纤毛摆动可以运送黏液。点击强扫是对这个过程的游戏化演示。',
 '图中两条蓝路代表同一个声门。真声带的振动面由复层鳞状上皮覆盖。',
 'HPV 6、11 型可引起复发性呼吸道乳头状瘤病。喉部是常见部位。',
 '声带表面的液体有润滑作用。干燥会影响声带振动。',
 '喉乳头状瘤通常是良性病变，可能干扰声带振动，引起声音嘶哑。',
 '声音嘶哑有多种原因。医生可以通过喉镜观察声带。'
];
function voiceLevels(){
 bg('m4');shade(.57);plate(74,42,1524,850);
 button(118,83,195,60,'第三章',cryptMenu,'cream',24);
 button(1354,83,193,60,'主菜单',()=>go('home'),'cream',24);
 title('第四章  ·  喉部声带',836,114,49);
 line('第 3 路是声门，4-5 起扩展至第 3、4 路。吸气时留意中间，发声时盯住两侧。',836,186,25,1350,'#bffff4');
 for(const d of voicePlan){
  const i=d.n-1,x=123+i%3*482,y=228+Math.floor(i/3)*140;
  let done=false;try{done=localStorage.getItem('epiwatch.voice.'+d.n)==='1'}catch{}
  button(x,y,454,79,'4-'+d.n+'    '+d.name,()=>enterVoice(d.n),done?'teal':d.n===1||d.n===5?'gold':'cream',31);
  line((done?'已通过  ·  ':'')+d.lanes+' 路    /    '+['气流节拍','新卡 · 杯状细胞','黏液栓','新卡 · 纤毛细胞','双路加速','乳头状瘤灶','黏液持续缩短','双侧防守','综合挑战'][i],x+227,y+106,23,434,'#ffecbf')
 }
 for(const [j,k] of [17,18,'plug','pap'].entries()){
  const x=119+j*361,over=zone(x,666,348,132,()=>{showBook('voice');tab=j<2?0:1;detail=j<2?bookCards.indexOf(k):enemies.length+nodeKeys.length+j});
  panel(c,x,666,348,132,24,over?'#215974':'#0a3042',j<2?'#74e3d7':'#f8ae89',3);
  airArt(k,x+71,729,126,animTime,(animTime+j)%3);
  line(j<2?deck[k][0]:threats[k][0],x+230,708,27,204,'#fff2cf');
  line(['跨路抛黏液','点按整路强扫','吸气时推进','红条交给 T 细胞'][j],x+230,757,21,200,'#a3ebef')
 }
 let echoWon=false;try{echoWon=localStorage.getItem('epiwatch.voice.10')==='1'}catch{}
 button(133,811,425,57,'4-10   声浪突围'+(echoWon?'  · 已通过':''),openEcho,echoWon?'teal':'gold',25);
 line('点角色查看图鉴   ·   可直接挑战',836,843,22,507,'#d6fff6');
 button(1114,811,425,57,'第五章  ·  宫颈转化区',zoneMenu,'teal',24)
}
// 手绘轮廓与局部动作共用同一个图鉴和战场时钟接口。
function airArt(k,x,y,w,t,age=10){
 const s=Math.sin(t*4+x*.002),hit=Math.sin(PI*clamp(age/.55)),blink=t%3.15>3.01;
 c.save();c.translate(x,y);c.scale(w/140,w/140);c.lineCap='round';c.lineJoin='round';
 const ink='#31203c',bad=k==='plug'||k==='pap';
 const path=(d,fill,edge=ink,lw=4)=>{
  const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}
  if(edge){c.strokeStyle=edge;c.lineWidth=lw;c.stroke(p)}
 };
 const bead=(a,b,r,v1,v2)=>{
  const g=c.createRadialGradient(a-r*.32,b-r*.37,1,a,b,r);
  g.addColorStop(0,v1);g.addColorStop(1,v2);oval(c,a,b,r,r,g);ring(c,a,b,r,ink,3.4);
  oval(c,a-r*.25,b-r*.48,r*.29,r*.14,'#fffdebcf')
 };
 function face(a,b){
  c.save();c.translate(a,b);
  for(const d of [-1,1]){
   const e=d*16;
   if(blink||bad&&age<.2)path('M'+(e-5)+' 1 q5 -6 10 0',null,ink,4);
   else{oval(c,e,0,6,bad?8:9,ink);oval(c,e-1,-3,2.4,3,'white')}
   if(bad)path('M'+d*7+' -6 l'+d*17+' -8',null,ink,5);
   oval(c,24*d,10,6,3.4,'#ff808e')
  }
  if(hit>.3)oval(c,0,10,6,7,ink);
  else path(bad?'M-7 13 Q0 4 7 13':'M-8 7 Q0 21 8 7',null,ink,4);
  c.restore()
 }
 oval(c,0,50,46,8,'#36234c45');c.translate(0,s*2-4*hit);
 if(k===17){
  c.rotate(-.06+.045*s+.16*hit);
  path('M-16 28 C-28 8 -62 -13 -47 -40 Q0 -59 47 -40 C62 -12 26 8 17 27 L26 45 Q0 59 -27 45 Z',grad(-46,98,'#e1fff8','#38d4bd','#057989'));
  for(const [j,a] of [-33,-15,5,28].entries())bead(a,-36+6*Math.sin(t*4+j),15+j%2*3,'#f3ffff','#1eacde');
  path('M-46 -27 Q0 -14 46 -27',null,'#ceffff',5);
  bead(37+12*hit,8-19*hit,10,'#d8ffec','#22c6b7');bead(-35,9,10,'#effffa','#16afa8');face(4,-3);
  if(hit>.1)bead(20+34*hit,-39-17*hit,10,'white','#34cfee')
 }else if(k===18){
  c.rotate(.045*s+.16*hit);
  path('M-44 -23 Q-2 -39 42 -25 L38 30 Q34 52 0 49 Q-40 52 -42 27 Z',grad(-30,86,'#e1efff','#8fa3ff','#7754bc'));
  for(let j=0;j<9;j++){
   const a=j*9-36,b=Math.sin(6*t+j*.47)*10+hit*17;
   const d='M'+a+' -23 q'+(b-10)+' -13 '+b+' '+(-25-6*Math.cos(j));
   path(d,null,ink,8);path(d,null,j%2?'#7cfcfc':'#60dfea',4)
  }
  path('M-41 -20 Q0 -24 40 -20',null,'#fff0c8',5);
  bead(-40,23,11,'#bacbff','#8961d3');bead(42+hit*14,15-hit*9,12,'#b8edff','#7358d0');face(5,6)
 }else if(k==='plug'){
  c.scale(1+.05*s,1-.06*s);c.rotate(s*.07);
  path('M-55 29 Q-62 11 -46 -8 C-49 -39 -25 -57 6 -39 Q40 -41 45 -11 Q60 10 48 25 L60 37 Q43 49 29 40 Q5 55 -10 42 Q-50 53 -55 29Z',grad(-48,96,'#fffcaa','#dcc753','#b27b2b'));
  for(const [a,b,r] of [[30,-22,12],[11,-36,10],[40,9,9],[18,26,5]])bead(a,b,r,'#fff9a8','#d2a239');
  oval(c,-26,-23,11,5,'#fffacc');face(-11,1)
 }else{
  path('M-55 40 Q-32 23 -13 26 L-20 -9 L20 -10 L13 26 Q52 26 55 40 Q0 59 -55 40Z','#cf4969');
  for(const [i,[a,b,r]] of [[-35,6,18],[35,3,17],[-26,-21,19],[22,-23,20],[0,-35,20],[0,1,35]].entries()){
   bead(a,b+3*Math.sin(t*4+i),r,'#ffb59a','#e43c74')
  }
  face(-2,0)
 }
 c.restore()
}
function airBackground(){
 const im=imgs.m4;
 if(ys.length===5){bg('m4');return}
 // 将原画两侧的组织带分别对准两路，中间留给双通道。
 for(const [sy,sh,y,h] of [[0,456,0,415],[456,124,415,220],[580,361,635,306]]){
  c.drawImage(im,0,sy*im.height/941,im.width,sh*im.height/941,0,y,1672,h)
 }
}
function airField(){
 const speak=voice(),dry=dryAir(),tight=narrowed(),mid=ys.length===5?522:525,half=ys.length===5?64:110;
 const heading=speak?'发声   ·   两侧冲刺':'吸气   ·   声门加速';
 panel(c,367,142,770,44,21,'#0c3246ee','#f8d48a',2);
 line(heading+'    '+Math.ceil(4-waveTime()%4)+'s',548,165,24,318,speak?'#ffe59a':'#92f9ff');
 line((tight?'隆起加速':'声门 '+(ys.length===5?'第 3 路':'第 3、4 路'))+'    /    '+(dry?'干燥 3s':'湿润 5s'),901,165,23,403,tight||dry?'#ffb598':'#ccfff7');
 c.save();c.lineCap='round';
 for(const d of [-1,1]){
  c.beginPath();
  for(let x=100;x<=1670;x+=5)c.lineTo(x,mid+d*(half-(tight?14:3)-(speak?9:2)*(1+Math.sin(x/27+time*10))));
  c.strokeStyle=tight?'#ff6f78aa':'#ffbd95ab';c.lineWidth=12;c.stroke();c.strokeStyle='#ffeacb';c.lineWidth=3;c.stroke()
 }
 if(ys.length===6){c.setLineDash([10,9]);c.beginPath();c.moveTo(98,mid);c.lineTo(1668,mid);c.strokeStyle='#8be7ef8f';c.stroke();c.setLineDash([])}
 ys.forEach((y,r)=>{
  const center=central(r),active=speak?[1,ys.length-2].includes(r):center;
  if(center)for(const x of xs)oval(c,x,y,6,6,'#cbffff8a');
  if(active)for(let i=0;i<9;i++){
   const x=130+((i*176+1560-time*215%1560)%1560);
   c.beginPath();c.moveTo(x+12,y+24);c.lineTo(x,y+32);c.lineTo(x+12,y+40);
   c.strokeStyle=center?'#9dfdff9e':'#c54a387a';c.lineWidth=6;c.stroke()
  }
 });c.restore()
}
function airPool(v,a,b){
 const y=ys[v.row];
 panel(c,a,y-45,b-a,90,39,'#2de8c365','#116565',3);
 for(let j=0;j<11;j++)ring(c,a+19+(b-a-38)*j/10,y+25*Math.sin(j*5+time*3),3+j%5,'#beffef',2);
 txt(c,'黏附 '+Math.ceil(v.until-time)+'s',(a+b)/2,y+35,19,'#c2ffef',4)
}
function airMotion(){
 for(const d of airDrops){
  const p=clamp((time-d.start)/.62),x=lerp(d.x,d.f.x,p),y=lerp(d.y,ys[d.f.row],p)-Math.min(109,d.y-178)*4*p*(1-p);
  oval(c,x,y,17,18,'#43f2d2');ring(c,x,y,17,'#105b6c',3);oval(c,x-5,y-5,5,5,'white')
 }
 for(const a of airSweeps){
  const p=(time-a.start)/.58,x=lerp(a.x,1670,p);
  c.save();c.globalAlpha=1-p*p;c.lineCap='round';
  for(let i=0;i<3;i++){
   c.beginPath();c.arc(x-i*24,a.y,44,-1.1,1.1);c.strokeStyle=a.manual?'#fff196':'#89ffff';c.lineWidth=a.manual?10:5;c.stroke()
  }
  c.restore()
 }
}
