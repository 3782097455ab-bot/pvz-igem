'use strict';
// 4-10：可选麦克风只连接本地分析节点，不回放、不录音、不上传。
let echo,echoMic=null,micToken=0;
const echoRows=[202,320,438,556,674,792];
const echoActors=[1,16,18],echoStyles=['直射 · 单体','散射 · 多路','穿透 · 成群'];
function openEcho(){
 stopMic();closeVoice();closeCrypt();closeZone();switchLanes();
 echo={state:'intro',t:0,x:245,y:438,keys:new Set(),role:0,hp:6,atp:50,next:0,shot:0,
  foes:[],bolts:[],sparks:[],drops:[],rings:[],orbs:[],kills:0,charge:0,boost:0,rest:0,
  immune:0,boss:null,mic:'麦克风关',pitch:0,volume:0,msg:'拖动或按方向键移动。长按空格或右下角蓄力。',until:5};
 go('echo')
}
function stopMic(){
 micToken++;
 const mic=echoMic;echoMic=null;
 if(mic){mic.stream.getTracks().forEach(t=>t.stop());mic.context.close().catch(()=>{})}
 if(echo){echo.mic='麦克风关';echo.pitch=echo.volume=0}
}
async function toggleMic(){
 if(echoMic||echo.mic==='等待授权'){stopMic();return}
 const token=++micToken;
 let stream,ctx;
 try{
  if(!navigator.mediaDevices?.getUserMedia)throw Error();
  echo.mic='等待授权';
  ctx=new AudioContext();await ctx.resume();if(token!==micToken)throw Error();
  stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:false});
  if(token!==micToken||page!=='echo'||!['intro','run'].includes(echo.state))throw Error();
  const input=ctx.createMediaStreamSource(stream),an=ctx.createAnalyser();an.fftSize=2048;input.connect(an);
  echoMic={stream,context:ctx,input,an,data:new Float32Array(an.fftSize),next:0};
  echo.mic='麦克风开';
  stream.getAudioTracks()[0].onended=()=>{if(token===micToken)stopMic()}
 }catch{
  stream?.getTracks().forEach(t=>t.stop());if(ctx)ctx.close().catch(()=>{});
  if(token===micToken){echo.mic='点击重试';echoMessage('麦克风不可用，可以长按空格或右下角蓄力。')}
 }
}
function echoPitch(buf,rate){
 let sum=0;for(const v of buf)sum+=v*v;
 const rms=Math.sqrt(sum/buf.length);
 if(rms<.012)return [0,0];
 let peak=0,lag=0;
 for(let k=Math.floor(rate/560);k<Math.min(buf.length/2,rate/78);k++){
  let xy=0,xx=0,yy=0;
  for(let j=0;j<buf.length/2;j+=2){const a=buf[j],b=buf[j+k];xy+=a*b;xx+=a*a;yy+=b*b}
  const score=xy/Math.sqrt(xx*yy+1e-10);
  if(score>peak){peak=score;lag=k}
  if(peak>.84&&score<peak-.05)break
 }
 return [clamp(rms*16),peak>.64?Math.round(rate/lag):0]
}
function echoMessage(s){echo.msg=s;echo.until=echo.t+2.6}
function echoSwitch(i){
 const e=echo;if(i===e.role||e.state!=='run')return;
 if(e.atp<25)return echoMessage('切换需要 25 ATP，靠近金色能量球收集。');
 e.atp-=25;e.role=i;e.shot=0;echoMessage(deck[echoActors[i]][0]+'   ·   '+echoStyles[i])
}
function pauseEcho(){
 const e=echo;
 if(e.state==='pause'){e.state='run';return}
 if(e.state!=='run')return;
 e.state='pause';e.keys.clear();e.drag=e.hold=null;stopMic()
}
function echoDown(ev){
 if(echo.state!=='run')return;
 const [x,y]=point(ev);
 if(y>=860&&x>1300)echo.hold=ev.pointerId;
 else if(y>134&&y<854)echo.drag={x,y,id:ev.pointerId};else return;
 echo.swipe=ev.pointerId;world.setPointerCapture?.(ev.pointerId)
}
function echoUp(ev){
 if(echo.drag?.id===ev.pointerId)echo.drag=null;
 if(echo.hold===ev.pointerId)echo.hold=null
}
function echoKey(ev){
 if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','Escape','KeyP','Digit1','Digit2','Digit3'].includes(ev.code))return;
 ev.preventDefault();
 if(ev.repeat)return;
 if(ev.code==='Escape'||ev.code==='KeyP')pauseEcho();
 else if(ev.code.startsWith('Digit'))echoSwitch(+ev.code.at(-1)-1);
 else if(echo.state==='run'){echo.keys.add(ev.code);if(ev.code!=='Space')echo.drag=null}
}
const echoBeat=t=>t%15<6?0:t%15<12?1:2;
function echoTick(dt){
 const e=echo;if(e.state!=='run')return;
 const t=e.t+=dt,beat=echoBeat(t),mic=echoMic;
 if(mic&&t>=mic.next){
  mic.next=t+.08;mic.an.getFloatTimeDomainData(mic.data);
  [e.volume,e.pitch]=echoPitch(mic.data,mic.context.sampleRate)
 }
 const power=Math.max(e.keys.has('Space')||e.hold!=null?1:0,e.pitch?1+Math.min(.28,e.volume*.28):0);
 if(t>=e.rest){
  e.charge=clamp(e.charge+dt*(power?power*(beat===1?1.4:beat===2?.6:1):-.16));
  if(e.charge>=1){
   e.charge=0;e.boost=t+2.6;e.rest=t+5;e.rings.push({x:e.x,y:e.y,t});
   echoMessage('共鸣！攻击变宽，伤害翻倍，冲击波清除飞弹。')
  }
 }
 const dx=e.drag?e.drag.x-e.x:+e.keys.has('ArrowRight')-e.keys.has('ArrowLeft');
 const dy=e.drag?e.drag.y-e.y:+e.keys.has('ArrowDown')-e.keys.has('ArrowUp');
 const speed=dt*555,scale=e.drag?Math.min(1,speed/(Math.hypot(dx,dy)||1)):speed/Math.max(1,Math.hypot(dx,dy));
 e.x=Math.min(1140,Math.max(88,e.x+dx*scale));e.y=Math.min(806,Math.max(190,e.y+dy*scale));
 if(e.next<26&&t>=1+e.next*1.48){
  const i=e.next++,row=[2,3,1,4,0,5,1,2,2,4,3,1,5,0,3,4,1,1,2,3,5,4,0,2,3,1][i];
  const k=i%5===3?'g':i%4===2?'rush':'p';
  e.foes.push({k,x:1670,y:echoRows[row],hp:k==='g'?45:20,born:t})
 }
 if(!e.boss&&t>=41){
  e.boss={k:'boss',x:1480,y:490,hp:660,max:660,next:t+2};e.foes.push(e.boss);
  echoMessage('回声兽出现！避开扇形飞弹，跟住它的高度持续攻击。')
 }
 if(e.boss){
  const b=e.boss;b.y=494+239*Math.sin((t-41)*.74);
  const segment=Math.max(0,Math.floor((b.max-b.hp)/165));
  if(segment>(b.stage||0)){
   b.stage=segment;
   e.drops.push({x:b.x-130,y:b.y,t});
   const rows=segment===1?[0,2,5]:segment===2?[2,2,2]:[0,3,5];
   rows.forEach((row,j)=>e.foes.push({k:'p',x:1510+j*78,y:echoRows[row],hp:20,born:t}));
   echoMessage(segment===2?'敌群排成一线，试试纤毛细胞的穿透。':'多路增援！试试中性粒细胞的散射。')
  }
  if(t>=b.next){
   b.next=t+(b.hp<330?1.6:2.1);
   const a=Math.atan2(e.y-b.y,e.x-b.x);
   for(let i=-2;i<=2;i++)e.orbs.push({x:b.x-74,y:b.y,vx:325*Math.cos(a+i*.21),vy:325*Math.sin(a+i*.21)})
  }
 }
 function hitPlayer(){
  if(t<e.immune)return;
  e.hp--;e.immune=t+1.05;e.sparks.push({x:e.x,y:e.y,t,color:'#ff8979'})
 }
 const boosted=t<e.boost;
 if(t>=e.shot){
  e.shot=t+[.19,.36,.38][e.role];
  for(const v of e.role===1?[-.26,0,.26]:[0]){
   e.bolts.push({x:e.x+39,y:e.y,v,role:e.role,dmg:[9,7,13][e.role]*(boosted?2:1),r:[12,13,36][e.role]*(boosted?2.2:1),hit:new Set()})
  }
 }
 for(const a of e.orbs){
  a.x+=dt*a.vx;a.y+=dt*a.vy;
  if(Math.hypot(a.x-e.x,a.y-e.y)<52){a.gone=true;hitPlayer()}
 }
 for(const f of e.foes)if(f.k!=='boss'){
  f.x-=dt*(f.k==='rush'?176:f.k==='g'?84:110)*(beat===0?1.32:1);
  if(f.x<42||Math.hypot(f.x-e.x,f.y-e.y)<68){f.gone=true;hitPlayer()}
 }
 for(const b of e.bolts){
  b.x+=dt*925;b.y+=dt*925*b.v;
  for(const f of e.foes){
   if(f.gone||f.hp<=0||b.hit.has(f)||Math.hypot(f.x-b.x,f.y-b.y)>b.r+(f.k==='boss'?102:42))continue;
   f.hp-=b.dmg;f.hit=t;b.hit.add(f);if(b.role!==2){b.gone=true;break}
  }
 }
 for(const a of e.rings){
  const r=(t-a.t)*1440;
  for(const b of e.orbs)if(Math.hypot(b.x-a.x,b.y-a.y)<r)b.gone=true;
  for(const f of e.foes)if(!f.gone&&f.wave!==a&&Math.hypot(f.x-a.x,f.y-a.y)<r){f.wave=a;f.hp-=14;f.hit=t}
 }
 for(const f of e.foes)if(f.hp<=0&&!f.gone){
  e.kills++;e.drops.push({x:f.x,y:f.y,t});e.sparks.push({x:f.x,y:f.y,t,color:'#ffcf56'})
 }
 for(const d of e.drops){
  const dist=Math.hypot(d.x-e.x,d.y-e.y);
  if(dist<87){d.gone=true;e.atp+=25;continue}
  if(dist<250){d.x+=(e.x-d.x)*dt*6;d.y+=(e.y-d.y)*dt*6}else d.x-=dt*169
 }
 e.drops=e.drops.filter(d=>d.x>0&&!d.gone);e.foes=e.foes.filter(f=>!f.gone&&f.hp>0);
 e.bolts=e.bolts.filter(b=>!b.gone&&b.x<1710&&b.y>111&&b.y<870);
 e.orbs=e.orbs.filter(b=>!b.gone&&b.x>0&&b.y>132&&b.y<850);
 e.rings=e.rings.filter(a=>t-a.t<1.23);e.sparks=e.sparks.filter(a=>t-a.t<.58);
 if(e.hp<=0||e.boss&&e.boss.hp<=0){
  e.state=e.hp>0?'won':'lost';stopMic();
  if(e.state==='won')try{localStorage.setItem('epiwatch.voice.10','1')}catch{localOK=false}
 }
}

function echoBeast(b,t){
 const pulse=Math.sin(t*6);
 c.save();c.translate(b.x,b.y);
 for(const sign of [-1,1]){
  c.save();c.scale(1,sign);c.rotate(.06*pulse);
  for(let i=0;i<3;i++){
   c.beginPath();c.moveTo(-12,30);c.quadraticCurveTo(77,27,113-i*56,139-i*4);
   c.quadraticCurveTo(8-i*53,114,-29,56);c.closePath();
   c.strokeStyle='#2b1546';c.lineWidth=9;c.stroke();c.fillStyle=i%2?'#fd6885':'#ffb853';c.fill()
  }
  c.restore()
 }
 ring(c,0,0,108+pulse*6,'#ff9aba90',4);
 oval(c,0,0,98,99,'#2a163e');oval(c,0,-2,91,91,grad(-87,173,'#ffbe96','#fa488b','#832663'));
 oval(c,-15,-3,72,67,'#471c4c');
 for(const s of [-1,1]){
  c.save();c.translate(-21+s*32,-22);c.rotate(-.43*s);oval(c,0,0,22,10,'#ffe99b');c.restore()
 }
 for(let i=-3;i<=3;i++){
  const h=5+Math.abs(Math.cos(t*7+i))*(19-Math.abs(i)*4);
  panel(c,-22+i*12,29-h,8,h*2,4,'#78fff1','#78fff1',1)
 }
 if(t-b.hit<.12)ring(c,0,0,96,'white',9);c.restore()
}
function echoWater(t,beat){
 c.fillStyle=grad(0,941,'#081b3c','#154659','#0a2144');c.fillRect(0,0,1672,941);
 const glow=['#69f4eb','#ffe180','#ffbba5'][beat];
 for(let i=0;i<7;i++){
  const y=143+i*118;
  for(let j=0;j<3;j++){
   c.beginPath();
   for(let x=0;x<=1680;x+=10){
    const v=y+(7+j*4)*Math.sin(x*.011+t*2+i+j*.5)*Math.sin(x*.005-t+i);
    c.lineTo(x,v)
   }
   c.lineWidth=j===0?3:2;c.strokeStyle=glow+(j===0?'72':'31');c.stroke()
  }
 }
 for(let i=0;i<108;i++){
  const x=1750-(i*379+t*(i%4*43+78))%1810,y=echoRows[i%6]+31*Math.sin(t+i*1.7);
  oval(c,x,y,3+i%9,2.2,glow+'60')
 }
}
function echoScene(){
 const e=echo,t=e.t,beat=echoBeat(t),active=t<e.boost;
 echoWater(t,beat);
 for(const d of e.drops)pic(c,'atp',d.x,d.y,58,58,t);
 if(e.charge>0||e.pitch){
  c.save();c.translate(e.x,e.y);c.beginPath();
  for(let j=0;j<=128;j++){
   const a=Math.PI*j/64,r=78+e.charge*15+(6+e.volume*10)*Math.sin((e.pitch?Math.round(e.pitch/20):8)*a+10*t);
   c.lineTo(r*Math.cos(a),r*Math.sin(a))
  }
  c.strokeStyle='#fff8b1';c.lineWidth=4;c.stroke();c.restore()
 }
 for(const a of e.rings){
  const r=(t-a.t)*1440;
  ring(c,a.x,a.y,r,'#9affef99',11);ring(c,a.x,a.y,r+13,'#fff4ae',4)
 }
 for(const b of e.bolts){
  const color=['#7dfaf8','#c5adff','#9effb4'][b.role];
  oval(c,b.x-12,b.y,36,b.r,color+'55');oval(c,b.x,b.y,16,b.r*.78,color);
  oval(c,b.x+4,b.y,9,b.r*.5,'#fffed5')
 }
 for(const f of e.foes){
  if(f.k==='boss')echoBeast(f,t);
  else{
   foePic(f.k,f.x,f.y+Math.sin(6*t+f.x*.007)*6,f.k==='g'?128:106);
   if(t-f.hit<.14)ring(c,f.x,f.y,53,'#fff3af',6)
  }
 }
 for(const a of e.orbs){
  oval(c,a.x,a.y,21,21,'#ff706655');oval(c,a.x,a.y,14,14,'#ff5369');oval(c,a.x,a.y,9,9,'#fff3d5')
 }
 const {x,y}=e,age=t-e.shot+[.19,.36,.38][e.role];
 for(let i=-1;i<=1;i++)oval(c,x-48,y+i*21,46+15*Math.sin(t*10+i),8,active?'#ffef9d':'#63eff396');
 if(active||t<e.immune)ring(c,x,y,80+5*Math.sin(t*12),active?'#ffea87':'#ff8999',6);
 c.save();if(t<e.immune)c.globalAlpha=.63;
 if(e.role===0)actor(c,9,x,y,t,'idle',0,.86,false,true);
 if(e.role===1)cryptPortrait(16,x,y,150,t,age);
 if(e.role===2)airArt(18,x,y,144,t,age);c.restore();
 for(const a of e.sparks)burst(c,a.x,a.y,(t-a.t)/.6,a.color);
 panel(c,0,0,1672,128,2,'#09273e','#528192',3);
 line('4-10   声浪突围',148,38,31,275,'#ffe394');
 for(let i=0;i<6;i++)panel(c,29+i*41,75,33,19,8,i<e.hp?'#ff8783':'#213f50','#e7b599',2);
 for(const [i,k] of echoActors.entries()){
  const a=299+i*277,on=e.role===i,over=zone(a,15,263,96,()=>echoSwitch(i));
  panel(c,a,15,263,96,21,on?'#fff0bd':over?'#236d7e':'#113e54',on?'#ffa952':'#52afa9',3);
  portrait(k,a+48,61,80);
  line((i+1)+' '+deck[k][0],a+171,42,25,165,on?'#592f17':'#ffefbe');
  line(echoStyles[i],a+171,80,23,165,on?'#22606a':'#a3ede5')
 }
 pic(c,'atp',1160,42,52);line(e.atp,1220,44,32,88,'#ffe98a');line('切换 25',1195,87,24,126,'#fdefbc');
 button(1280,28,206,68,e.mic,toggleMic,echoMic?'teal':'cream',25);
 button(1496,28,154,68,'暂停',pauseEcho,'navy',26);
 if(e.boss){
  panel(c,493,143,686,41,19,'#361e40','#ffbdab',3);
  const hp=clamp(e.boss.hp/e.boss.max);
  if(hp>.05)panel(c,498,148,676*hp,31,15,'#e25875','#fc9179',2);
  txt(c,'回声兽   '+Math.ceil(hp*100)+'%',836,164,24,'#ffffff',4)
 }
 panel(c,0,856,1672,85,1,'#09273e','#60b0b6',3);
 line(['吸气 · 敌人加快','发声 · 蓄力加快','干燥 · 蓄力减慢'][beat],161,898,26,289,'#ffe590');
 line(t<e.until?e.msg:'方向键或拖动移动，守住左侧。靠近 ATP 自动收集。',678,899,23,726,'#eafffe');
 const status=active?'共鸣强化':t<e.rest?'冷却 '+Math.ceil(e.rest-t)+' 秒':'蓄力 '+Math.floor(e.charge*100)+'%';
 line(status+(e.pitch?'  '+e.pitch+' Hz':''),1177,883,22,238,'#fffbd6');
 panel(c,1064,905,232,14,7,'#042335','#98f8f1',2);
 const fill=t<e.rest?(1-(e.rest-t)/5):e.charge;
 if(fill>.06)panel(c,1065,906,230*fill,12,6,t<e.rest?'#77d8cf':'#ffdf68','#ffffff',1);
 panel(c,1320,869,331,59,20,e.hold!=null||e.keys.has('Space')?'#ffc36e':'#75efde','#fcf4cc',3);
 line('长按蓄力  /  空格',1485,900,26,310);
 if(e.state==='run')return;
 zones=[];shade(.62);
 const intro=e.state==='intro',pause=e.state==='pause',win=e.state==='won';
 plate(297,187,1078,569);
 title(intro?'4-10   声浪突围':pause?'已暂停':win?'回声兽退场！':'声道失守',836,269,53);
 const info=intro?['方向键或拖动移动，自动射击。别让敌人撞到你或穿过左边界。','靠近 ATP 自动拾取，花 25 点按 1 / 2 / 3 或点上方头像切换角色。','发声期蓄力最快。轻哼或长按空格、右下角，震开飞弹并强化攻击。','麦克风自愿开启，声音仅在本机分析。无需喊叫，暂停即关闭。']:
 pause?['浆细胞集中打首领，中性粒细胞散射，纤毛细胞穿透敌群。','蓄满触发冲击波，接下来 2.6 秒攻击变宽、伤害翻倍。','麦克风已关闭，继续游戏后可重新开启。']:
 ['击破 '+e.kills+' 个目标    ·    用时 '+Math.floor(t)+' 秒    ·    剩余 '+e.hp+' 体力',win?'已守住六条声道，下一站是宫颈转化区。':'跟住敌人的高度，留意吸气时的加速。','回声兽和共鸣冲击波是游戏中的虚构设定。'];
 if(intro&&e.mic==='点击重试')info[3]='麦克风不可用，长按空格或右下角也可触发共鸣。';
 info.forEach((msg,i)=>line(msg,836,358+i*61,27,990,i===2?'#ffe594':'#d8fff4'));
 button(350,614,264,79,'第四章',voiceMenu,'cream',29);
 if(intro)button(646,614,380,79,e.mic==='麦克风关'?'开启麦克风（可选）':e.mic,toggleMic,'teal',29);
 else if(pause||win)button(646,614,380,79,'重新挑战',openEcho,'teal',30);
 else button(646,614,380,79,'查看玩法',openEcho,'teal',30);
 button(1059,614,263,79,intro?'开始':pause?'继续':win?'第五章':'再试一次',()=>{if(win)zoneMenu();else if(pause)pauseEcho();else{if(!intro)openEcho();echo.state='run'}},'gold',30)
}
