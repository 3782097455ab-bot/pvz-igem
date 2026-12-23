'use strict';
// 与普通关共用五条皮纹、图像和结算。计时只在 run 推进。
let sprint;
const sprintPlan=[
 {name:'找到裂口',start:0,count:10,step:1.42,speed:164,trios:[],cuts:[[4,1,3],[10,3,4]]},
 {name:'两侧夹击',start:18,count:15,step:1,speed:194,trios:[2,7,12],cuts:[[2,2,4],[7,4,3],[11,0,3]]},
 {name:'密集来袭',start:37,count:22,step:.78,speed:225,trios:[1,5,10,13,18,21],cuts:[[2,3,4],[5,1,3],[9,2,4],[12,4,3],[13,0,4]]}
];
function sprintSchedule(){
 const events=[],tier=tierFor(1),pace=[1,1.13,1.26][tier];
 sprintPlan.forEach(({start,count,step,speed,trios,cuts},i)=>{
  for(let j=0;j<count;j++)events.push({t:start+1+j*step,row:(j*3+i+2+Math.floor(j/5))%5,k:trios.includes(j)||tier>0&&(j%6===2||tier===2&&j%6===4)?'g':'p',speed:(speed+j%3*13)*pace});
  for(const [sec,row,col] of cuts)events.push({t:start+sec,row,col,k:'cut',speed})
 });
 return events.sort((a,b)=>a.t-b.t)
}
function beginSprint(demo){
 switchLanes();chapterTab=1;nodePractice=false;stage=10;biome=0;
 sprint={demo,state:'intro',t:0,lives:3,kills:0,seals:0,queue:sprintSchedule(),mobs:[],cuts:[],fx:[],stroke:null,blink:-1};
 go('sprint')
}
function pauseSprint(){
 const s=sprint;s.stroke=null;
 if(s.state==='run')s.state='pause';
 else if(s.state==='pause')s.state='run'
}
function stepSprint(dt){
 const s=sprint;if(s.state!=='run')return;
 s.t+=dt;
 while(s.queue.length&&s.queue[0].t<=s.t){
  const e=s.queue.shift();
  if(e.k==='cut')s.cuts.push({...e,x:xs[e.col],y:ys[e.row],until:s.t+sprintSeconds(),armed:0});
  else s.mobs.push({...e,x:1582,hp:e.k==='g'?2:1})
 }
 s.cuts=s.cuts.filter(h=>{
  if(h.until>s.t)return true;
  for(let i=0;i<2;i++)s.mobs.push({...h,x:h.x+i*173,hp:1,k:'p',speed:180});
  s.fx.push({x:h.x,y:h.y,t:s.t,msg:'裂口漏入'});return false
 });
 s.mobs=s.mobs.filter(m=>{
  m.x-=m.speed*dt;
  if(m.x>=98)return true;
  s.lives=Math.max(0,s.lives-1);s.blink=s.t;s.fx.push({x:160,y:ys[m.row],t:s.t,msg:'防线 −1'});return false
 });
 s.fx=s.fx.filter(v=>s.t-v.t<.65);
 if(!s.lives)s.state='lost';
 else if(!s.queue.length&&!s.cuts.length&&!s.mobs.length){
  s.state='win';
  if(arcadeRun)arcadeWin();else if(!s.demo)victory();
  else{award=-1;awaitCard=false;flashAt=animTime;go('prize')}
 }
}
function endAt(h,x,y){
 for(const d of [-1,1])if(Math.hypot(h.x+116*d-x,h.y-y)<60)return d;
 return 0
}
function seal(h){
 const s=sprint;s.seals++;s.cuts=s.cuts.filter(u=>u!==h);
 s.fx.push({x:h.x,y:h.y,t:s.t,msg:'已封口',seal:true})
}
function startStroke(x,y,id){
 const s=sprint;s.skip=null;
 for(const h of s.cuts){
  const d=endAt(h,x,y);if(d){s.stroke={h,d,id};return}
 }
}
function endStroke(id,x,y){
 if(page!=='sprint'||sprint.state!=='run'||sprint.stroke?.id!==id)return;
 const {h,d}=sprint.stroke;sprint.stroke=null;
 if(sprint.cuts.includes(h)&&endAt(h,x,y)===-d){seal(h);sprint.skip=[x,y]}
}
function tapSprint(x,y){
 const s=sprint;if(s.state!=='run')return;
 if(s.skip){const [a,b]=s.skip;s.skip=null;if(Math.hypot(x-a,y-b)<80)return}
 for(const h of s.cuts){
  const d=endAt(h,x,y);
  if(!d)continue;
  if(h.armed===-d)seal(h);else h.armed=d;
  return
 }
 const dist=m=>Math.hypot(m.x-x,(ys[m.row]-y)*1.14);
 const m=s.mobs.filter(m=>dist(m)<83).sort((a,b)=>dist(a)-dist(b))[0];
 if(!m)return;
 m.hit=s.t;
 if(--m.hp===0){s.mobs.splice(s.mobs.indexOf(m),1);s.kills++}
 s.fx.push({x:m.x,y:ys[m.row],t:s.t,msg:m.hp?'再点一下':''})
}
function drawCut(h,s=sprint){
 const {x,y,armed}=h;
 c.save();c.lineCap='round';c.lineJoin='round';
 c.beginPath();c.moveTo(x-116,y);
 for(const [dx,dy] of [[-76,-9],[-42,14],[4,-16],[35,7],[69,-7],[116,0]])c.lineTo(x+dx,y+dy);
 for(const [color,w] of [['#ffdf9f',30],['#8b3147',23],['#f06965',11]]){
  c.strokeStyle=color;c.lineWidth=w;c.stroke()
 }
 for(const d of [-1,1]){
  const selected=armed===d||s.stroke?.h===h&&s.stroke.d===d;
  oval(c,x+116*d,y,32,32,selected?'#0d927c':'#143e51');
  ring(c,x+116*d,y,32,selected?'#9affdb':'#ffe49a',5);txt(c,selected?'好':d===1?'‹':'›',x+116*d,y-2,38,'#ffedb1')
 }
 if(s.stroke?.h===h){
  c.beginPath();c.moveTo(x+116*s.stroke.d,y);c.lineTo(...pointer);c.lineWidth=11;c.strokeStyle='#64ffdb';c.stroke()
 }
 panel(c,x-82,y-62,164,37,18,'#84334b','#ffdfad',3);
 txt(c,(armed?'点另一端 ':'连两端 ')+Math.ceil(h.until-s.t)+'s',x,y-43,21,'#fff4ce');
 c.restore()
}
function sprintScene(){
 const s=sprint;
 bg(grounds[0]);
 const i=s.t>=37?2:s.t>=18?1:0;
 panel(c,-6,-10,1684,164,18,grad(0,152,'#1e6273','#0d344b'),'#f8cd78',5);
 line(arcadeRun?arcadeLabel(1):'1-10   指尖封口',200,58,38,363,'#ffe8ab');
 txt(c,'第 '+(i+1)+' / 3 波    '+sprintPlan[i].name,820,54,32,'#fff4cb');
 panel(c,461,95,718,18,9,'#08283a','#5d999d',2);
 panel(c,461,95,Math.max(2,718*clamp(s.t/54.38)),18,9,'#ffcd60','',0);
 for(const pos of [18,37])oval(c,461+718*pos/54.38,104,5,12,'#fff1bd');
 txt(c,'防线',93,111,25,'#fff6e4');
 for(let l=0;l<3;l++){const x=181+l*51;if(l<s.lives)pic(c,'shield',x,109,40,48);else ring(c,x,108,14,'#739ba0',4)}
 txt(c,'拦截   '+s.kills,1320,57,28,'#ffedbc');txt(c,'修补   '+s.seals,1320,107,25,'#9af5d6');
 if(s.state==='run')button(1476,33,161,81,'暂停',pauseSprint,'cream',30);
 for(const y of ys){pic(c,'shield',53,y,70,83)}
 for(const m of s.mobs){
  const y=ys[m.row];oval(c,m.x,y+45,54,10,'#73303843');
  packArt(m.x,y,157,m.hp>1?3:1,s.t+m.row*.54,s.t-m.hit<.2);
  if(m.hp>1)txt(c,'点两下',m.x,y-57,21,'#ffedaa',6)
 }
 for(const h of s.cuts)drawCut(h);
 for(const v of s.fx){
  const p=(s.t-v.t)/.65;
  c.save();c.globalAlpha=clamp(2-2*p);
  if(v.seal){
   panel(c,v.x-123,v.y-11,246,22,11,'#58e6c1','#146960',3);
   portrait(7,v.x,v.y,119)
  }
  burst(c,v.x,v.y,p,v.seal?'#72ffdd':'#ffe676',12,76);
  txt(c,v.msg,v.x,v.y-45-40*p,24,'#fff6c4',6);c.restore()
 }
 if(s.t-s.blink<.35){c.fillStyle='#f52a4130';c.fillRect(0,158,1672,720)}
 panel(c,0,870,1672,80,14,'#0c3047ee');
 txt(c,'点小病毒 1 次   ·   点三颗团 2 次      |      从裂口一端划到另一端，也可依次点两端',836,907,28,'#ffefbc');
 if(s.state==='run'){
  if(pointer[1]>180&&pointer[0]>0){ring(c,...pointer,19,'#fff5c4',3);portrait(2,pointer[0]+22,pointer[1]+26,66)}
  return
 }
 const intro=s.state==='intro',lost=s.state==='lost';
 shade(.49);plate(298,145,1076,650);
 txt(c,intro?'指尖封口':lost?'防线失守':'已暂停',836,236,65,'#ffdf8b');
 txt(c,intro?'手指表皮   ·   特别关':('已拦截 '+s.kills+' 组     已修补 '+s.seals+' 处'),836,307,28,'#aff5df');
 packArt(523,426,157,1,animTime);packArt(827,425,159,3,animTime);
 drawCut({x:1145,y:426,until:s.t+sprintSeconds(),armed:0});
 for(const [x,l] of [[523,'点一下'],[827,'点两下'],[1145,both(sprintSeconds()+' 秒内连两端','Seal within '+sprintSeconds()+'s')]])txt(c,l,x,527,27,'#fff9db');
 txt(c,'不消耗 ATP。裂口超时会多出两颗，放过三组就会失守。',836,596,28,'#fff0ca');
 button(452,662,333,81,arcadeRun?arcadeTitle():'选择关卡',arcadeRun?openArcade:()=>go('levels'),'cream',30);
 button(835,662,385,81,intro?'开始防守':lost?'再试一次':'继续游戏',()=>{if(lost)beginSprint(s.demo);sprint.state='run'},'gold',32)
}
