'use strict';
let page='home',entered=0,zones=[],pointer=[-1,-1],pressed=false,detail=0,tab=0,backPage='home',viewKind=null;
function go(p){if(page==='echo'&&p!=='echo')stopMic();if(p==='home'&&cervix)closeZone();if(p==='home'&&larynx)closeVoice();if(p==='home'&&crypt)closeCrypt();page=p;entered=animTime;pointer=[-1,-1];zones=[]}
function hit(x,y,w,h){return pointer[0]>=x&&pointer[1]>=y&&pointer[0]<x+w&&pointer[1]<y+h}
function zone(x,y,w,h,action){zones.push({x,y,w,h,action});return hit(x,y,w,h)}
function grad(y,h,...colors){const g=c.createLinearGradient(0,y,0,y+h);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function line(s,x,y,size,max,color='#163e48',align='center'){
 c.save();c.textAlign=align;c.textBaseline='middle';c.font='bold '+size+'px "Microsoft YaHei",sans-serif';c.fillStyle=color;c.fillText(s,x,y,max);c.restore()
}
function para(s,x,y,size,width,color='#183e45',spacing=1.55){
 c.save();c.font='bold '+size+'px "Microsoft YaHei",sans-serif';let row='';
 for(const ch of s){if(c.measureText(row+ch).width>width&&!('，。！、？：）'.includes(ch))||ch==='\n'){line(row,x,y,size,width,color,'left');y+=size*spacing;row=''}if(ch!=='\n')row+=ch}
 if(row)line(row,x,y,size,width,color,'left');c.restore()
}
function bg(k){c.drawImage(imgs[k],0,0,1672,941)}
function shade(alpha=.55){c.fillStyle='rgba(4,23,43,'+alpha+')';c.fillRect(0,0,1672,941)}
function plate(x,y,w,h){panel(c,x,y+7,w,h,32,'#072735','#052130',6);panel(c,x,y,w,h,32,grad(y,h,'#226779','#104658','#103043'),'#f7c772',5);panel(c,x+8,y+8,w-16,h-16,25,'#0000','#64b9af',2)}
const palettes={gold:['#fff9a3','#ffcc42','#f59526','#b64a16','#5c291b'],teal:['#a3ffed','#43ddc6','#15b9b2','#12798a','#103948'],navy:['#4b90a2','#236478','#18485e','#0c3044','#fff6d8'],cream:['#fffbed','#ffeac1','#ffc476','#cb7340','#532e20'],pink:['#ffded0','#ff9579','#ff7659','#be4e4e','#531c2a']};
function button(x,y,w,h,label,action,color='gold',size=29,icon=''){
 const over=zone(x,y,w,h,action),p=palettes[color],r=Math.min(30,h*.39),dy=over?(pressed?5:-4):0;
 c.save();c.translate(0,dy);panel(c,x,y+5,w,h,r,p[3],'#082f41',5);
 panel(c,x,y,w,h-3,r,grad(y,h,...p.slice(0,3)),over?'white':'#082f41',4);
 panel(c,x+5,y+5,w-10,h-15,Math.max(5,r-5),'#ffffff08','#ffffff82',2);
 if(icon==='play'){
  c.beginPath();c.moveTo(x+58,y+h*.26);c.lineTo(x+58,y+h*.71);c.lineTo(x+94,y+h*.485);c.closePath();c.fillStyle='#fffbe0';c.fill();c.lineJoin='round';c.strokeStyle='#733817';c.lineWidth=5;c.stroke()
 }else if(icon){
  const a=x+60,b=y+h/2;c.save();c.translate(a,b);c.rotate(-.13);
  if(icon==='book'){panel(c,-23,-18,46,39,6,'#fff6ca','#164551',4);panel(c,-17,-26,40,39,6,'#ff9265','#164551',4);panel(c,-6,-18,20,9,3,'#ffed9c','#713728',2)}
  else{oval(c,0,0,24,24,'#135868');txt(c,'?',0,1,37,'#fffcdb')}
  c.restore()
 }
 line(label,x+w/2+(icon?20:0),y+h*.48,size,w-(icon?113:28),p[4]);c.restore()
}
function title(s,x,y,size){
 c.save();c.lineJoin='round';c.textBaseline='middle';c.textAlign='center';c.font='bold '+size+'px "Microsoft YaHei",sans-serif';
 for(const [o,th,col] of [[size*.067,size*.17,'#082e44'],[0,size*.155,'#092f43'],[0,size*.066,'#fff4bc'],[0,size*.027,'#743324']]){
  c.lineWidth=th;c.strokeStyle=col;c.strokeText(s,x,y+o)
 }
 c.fillStyle=grad(y-size*.53,size,'#fffce7','#ffe657','#ff912b');c.fillText(s,x,y);c.restore()
}
function home(){
 bg('home');
 for(let j=0;j<18;j++){
  const x=350+(j*277)%1000+12*Math.sin(j+animTime),y=925-(j*127+animTime*(12+j%4*4))%910;
  ring(c,x,y,3+j%7,'#dcffff88',1.5)
 }
 const lift=4*Math.sin(animTime*1.6);
 c.save();c.translate(836,202+lift);c.rotate(-.045);
 for(const [i,ch] of [...'上皮守望'].entries()){
  c.save();c.translate((i-1.5)*159,Math.abs(i-1.5)*13);c.rotate((i-1.5)*.075);title(ch,0,0,145);c.restore()
 }c.restore();
 panel(c,629,318+lift,414,57,27,'#0a4156','#ffdc80',4);txt(c,'HPV  ·  微观防线',836,346+lift,31,'#fff0bc');
 button(594,424,484,108,'开始游戏',()=>cleared>=10?nodeSelect():launchStage(cleared+1),'gold',48,'play');
 button(646,568,380,83,'图  鉴',()=>showBook('home'),'teal',36,'book');
 button(646,682,380,83,'游戏规则',()=>go('rules'),'cream',35,'help');
 if(!localOK||cleared)txt(c,!localOK?'当前浏览器仅保留本次进度':cleared===20?'已通过 2-10':cleared>=10?'第二章选关    ·    推荐 '+levelNo(cleared+1):'继续  '+levelNo(cleared+1),836,819,24,'#fff8da',6)
}
function levels(){
 if(chapterTab===2)return nodeLevels();
 bg('home');shade(.58);plate(112,49,1448,832);txt(c,'第一章   ·   手指表皮',836,125,48,'#ffe7a5');
 button(153,86,235,62,'第二章',nodeSelect,'teal',25);
 button(1320,86,190,62,'主菜单',()=>go('home'),'cream');
 for(let j=0;j<9;j++){
  const x=193+(j%3)*442,y=205+Math.floor(j/3)*126,k=j+1;
  if(j<=cleared)button(x,y,396,92,'1-'+k+'    '+chapters[j][0]+(j<cleared?'  已过':''),()=>launchStage(k),j===cleared?'gold':'teal',29);
  else{panel(c,x,y,396,92,24,'#102f43','#448394',3);txt(c,'1-'+k+'    尚未解锁',x+198,y+46,28,'#98b6b8')}
 }
 if(cleared>=9)button(353,558,966,61,'1-10     指尖封口    ·    特别关'+(cleared===10?'  已过':''),()=>launchStage(10),'gold',28);
 else button(353,558,966,61,'提前体验   ·   1-10  指尖封口   （不计进度）',()=>beginSprint(true),'teal',26);
 txt(c,'自由挑战   ·   基础卡全开',836,658,33,'#fff1ca');
 maps.forEach((name,i)=>button(173+i*269,699,248,92,name,()=>launchStage(0,i),'cream',28));
 button(186,808,384,52,'第三章  ·  隐窝',cryptMenu,'navy',23);
 button(642,808,384,52,'第四章  ·  声带',voiceMenu,'navy',23);
 button(1098,808,384,52,'第五章  ·  转化区',zoneMenu,'teal',23)
}
function pauseScreen(){
 const lost=phase==='lost';shade();plate(392,230,888,470);
 txt(c,lost?'防线失守':'暂停',836,307,54,lost?'#ffbfa1':'#ffedb2');
 txt(c,lost?loss:label(),836,392,32,'#fff4d3');
 button(535,453,602,83,lost?'再试一次':'继续游戏',()=>lost?reset():pause(false),'gold',34);
 button(485,572,326,72,'主菜单',()=>go('home'),'cream');button(859,572,326,72,'重新选卡',openPicker,'teal')
}
function prize(){
 bg('prize');const age=animTime-entered,dt=animTime-flashAt;
 if(awaitCard){
  title('守住了！',836,163,78);
  const y=280+10*Math.sin(age*3);
  c.save();c.shadowBlur=52;c.shadowColor='#ff9d07';panel(c,681,y,310,386,28,'#0a5362','#85351e',8);c.restore();
  panel(c,694,y+13,284,360,21,grad(y,355,'#2dbdbe','#084a66'),'#ffd772',6);
  for(let j=0;j<3;j++)ring(c,836,y+164,83+j*13,'#fff3bc60',3);
  pic(c,'atp',836,y+166,140);txt(c,'新 伙 伴',836,y+312,37,'#fff7ca');
  const flip=()=>{awaitCard=false;flashAt=animTime};
  zone(668,250,336,442,flip);button(620,741,432,83,'点击翻开新卡',flip,'gold',37);return
 }
 if(award>=0){
  title(nodeMode()&&nodePractice?'新伙伴预览':'新伙伴加入',836,119,66);
  if(award>=19)zoneArt(award,836,314,280,age,age%3);
  else if(award>=17)airArt(award,836,314,280,age,age%3);
  else if(buddies[award])fieldArt(c,award,836,318,283,Math.max(0,dt));
  else portrait(award,836,323+Math.sin(age*3)*6,274,[0,1,2,0][Math.floor(animTime*2.7)%4]);
  txt(c,deck[award][0],836,480,53,'#153e50');txt(c,roles[award]+'    /    '+deck[award][1]+' ATP    /    冷却 '+cooldown[award]+' 秒',836,549,28,'#863a27');
  panel(c,354,595,964,121,24,'#fff9e8e6','#c68132',3);para(deck[award][3],394,634,26,882)
 }else{
  title(nodeMode()&&nodePractice?'练习完成':stage===19?'守住淋巴结':stage===10?(sprint.demo?'体验完成':'第一章通关'):'防守成功',836,230,83);txt(c,label(),836,403,45,'#18374b');
  txt(c,stage===10?'拦截 '+sprint.kills+' 组    ·    修补 '+sprint.seals+' 处裂口    ·    剩余防线 '+sprint.lives+' / 3':'守住 '+waves[biome].length+' 波    ·    剩余医生 '+docs.filter(u=>u.state==='ready').length+' / '+docs.length,836,509,32,'#623226')
  if(nodeMode())line('接应 '+nodeState.delivered+' 次    ·    胞葬 '+nodeState.eaten+' 次    ·    留存 '+nodeState.stored+' 枚    ·    超时 '+nodeState.missed+' 次',836,602,28,1010,'#155462');
  if(cervix)line(zoneFacts[cervix.n-1],836,602,26,1070,'#155462');
  if(larynx)line(voiceFacts[larynx.n-1],836,602,26,1070,'#155462');
  if(stage===10)line('疣与某些类型的 HPV 有关。避免抓挠或抠疣，以免扩散到其他部位。',836,602,27,1020,'#155462')
 }
 button(402,768,398,92,'返回主菜单',()=>go('home'),'cream',36);
 button(865,768,398,92,cervix?.n===9?'进入 5-10':larynx?.n===9?'进入 4-10':stage===10&&!sprint.demo?'进入第二章':crypt?.n===9?'进入 3-10':stage===19?'进入 2-10':stage===10||!stage&&biome===4?'选择关卡':'下一关',proceed,'teal',36);
 if(dt<.5){c.save();c.globalAlpha=.88*clamp(1-dt/.5);c.fillStyle='white';c.fillRect(0,0,1672,941);c.restore()}
}
