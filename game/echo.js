'use strict';
// 4-10：可选麦克风只连接本地分析节点，不回放、不录音、不上传。
let echo,echoMic=null,micToken=0;
const echoRows=[202,320,438,556,674,792];
const echoActors=[1,16,18],echoStyles=['直射 · 单体','散射 · 多路','穿透 · 成群'];
function openEcho(){
 stopMic();closeVoice();closeCrypt();closeZone();switchLanes();
 echo={state:'intro',t:0,x:245,y:438,keys:new Set(),role:0,hp:voiceLives(),maxHP:voiceLives(),atp:75,next:0,stage:0,offset:0,elapsed:0,wind:0,sticky:0,gust:0,gate:null,shot:0,
  foes:[],bolts:[],sparks:[],drops:[],rings:[],orbs:[],kills:0,charge:0,boost:0,rest:0,
  immune:0,boss:null,mic:'麦克风关',pitch:0,volume:0,msg:'移动对准目标，注意下一队的蓝色预警。',until:5};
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
  stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:false},video:false});
  if(token!==micToken||page!=='echo'||!['intro','run'].includes(echo.state))throw Error();
  const input=ctx.createMediaStreamSource(stream),an=ctx.createAnalyser();an.fftSize=2048;input.connect(an);
  echoMic={stream,context:ctx,input,an,data:new Float32Array(an.fftSize),next:0};
  echo.mic='麦克风开';echo.hold=null;echo.keys.delete('Space');
  stream.getAudioTracks()[0].onended=()=>{if(token===micToken)stopMic()}
 }catch{
  stream?.getTracks().forEach(t=>t.stop());if(ctx)ctx.close().catch(()=>{});
  if(token===micToken){echo.mic='点击重试';echoMessage('麦克风不可用，可以长按空格或右下角蓄力。')}
 }
}
function echoPitch(buf,rate){
 let sum=0;for(const v of buf)sum+=v*v;
 const rms=Math.sqrt(sum/buf.length);
 if(rms<.006)return [0,0];
 let peak=0,lag=0;
 for(let k=Math.floor(rate/650);k<Math.min(buf.length/2,rate/78);k++){
  let xy=0,xx=0,yy=0;
  for(let j=0;j<buf.length/2;j+=2){const a=buf[j],b=buf[j+k];xy+=a*b;xx+=a*a;yy+=b*b}
  const score=xy/Math.sqrt(xx*yy+1e-10);
  if(score>peak){peak=score;lag=k}
  if(peak>.84&&score<peak-.05)break
 }
 return [clamp(Math.log2(rms/.006)/5),peak>.64?Math.round(rate/lag):0]
}
function echoMessage(s){echo.msg=s;echo.until=echo.t+2.6}
function echoSwitch(i){
 const e=echo;if(i===e.role||e.state!=='run')return;
 if(e.atp<25)return echoMessage('切换需要 25 ATP，靠近金色能量球收集。');
 e.atp-=25;e.role=i;e.shot=Math.min(e.shot,e.t+.12);echoMessage(deck[echoActors[i]][0]+'   ·   '+echoStyles[i])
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
 if(!echoMic&&y>=860&&x>1300)echo.hold=ev.pointerId;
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
 else if(echo.state==='run'&&!(echoMic&&ev.code==='Space')){echo.keys.add(ev.code);if(ev.code!=='Space')echo.drag=null}
}
// Each tuple is [time, preferred role, centre lane]. A defeated focus starts a fresh interval.
const echoSets=[
 [[1,0,2],[6,2,4],[11,1,2],[16,2,1],[20,0,5],[25,1,3]],
 [[1,1,3],[5,2,0],[10,0,3],[13,2,5],[17,1,1],[21,2,3]]
];
const echoInterval=[.19,.34,.36];
const echoBeat=t=>t%16<5?0:t%16<10?1:t%16<12?2:3;
function echoEnergy(pitch,volume){
 if(!pitch)return 0;
 return .21+.24*clamp((pitch-90)/360)+.25*volume
}
function formation(e,role,row,reinforcement=false){
 // Narrow volleys, a four-target train or two enemies per lane across three lanes.
 const n=[1,6,4][role];
 for(let j=0;j<n;j++){
  const lane=row+(role===1?j%3-1:0);
  const hp=[200,58,98][role]*(reinforcement?.66:1);
  const k=role === 0?'g':role===2?'rush':'p';
  const x=1650+(role===1?Math.floor(j/3)*164:118*j);
  const turn=role===0&&(e.stage>0||row===5);
  const dest=turn?lane+(lane>=3?-1:1):lane;
  e.foes.push({k,x,y:echoRows[lane],hp,max:hp,born:e.t,lane,dest,role,group:row,speed:[209,250,246][role]})
 }
}
function startFocus(e){
 const late=e.stage===2;
 e.stage++;e.elapsed=0;e.atp=Math.max(50,e.atp);e.next=0;
 const hp=late?855:690;
 e.boss={k:'boss',x:1495,y:490,hp,max:hp,next:1.6,pattern:0,late,call:late?5:7};
 e.foes.push(e.boss);
 echoMessage(late?'喉乳头状瘤 · 复发！找准弹幕的缺口，留意换路增援。':'喉乳头状瘤 · 初现！浆细胞集中直射，留意两侧黏液。')
}
function aimFan(e,b,count,offset=0){
 const angle=Math.atan2(e.y-b.y,e.x-b.x);
 for(let i=0;i<count;i++){
  const a=angle+offset+(i-(count-1)/2)*.183;
  e.orbs.push({x:b.x-82,y:b.y,vx:338*Math.cos(a),vy:338*Math.sin(a)})
 }
}
function echoDirector(e,dt){
 const s=e.elapsed+=dt,b=e.boss;
 if(!b){
  const a=echoSets[e.stage/2][e.next];
  if(a&&s>=a[0]){formation(e,a[1],a[2]);e.next++}
  if(s>=(e.stage===0?31:25))startFocus(e);
  return
 }
 b.y=494+211*Math.sin(s*(b.late?.84:.67));
 if(s>=b.next){
  const kind=b.late?b.pattern%3:0;
  if(kind===0)aimFan(e,b,b.late?7:5);
  if(kind===1){
   // Show the safe lane before the two offset curtains leave the right side.
   e.gate={gap:(b.pattern*3+2)%6,at:e.t+.95};
   e.gust=e.t+2.7;echoMessage('气流变强！沿亮绿色通道穿过弹墙。')
  }
  if(kind===2){
   for(let i=0;i<10;i++){
    const a=2.04+i*.245;
    e.orbs.push({x:b.x-72,y:b.y,vx:320*Math.cos(a),vy:320*Math.sin(a),curve:i%2?96:-96,born:e.t})
   }
  }
  b.next=s+(b.late?1.78:2.25)*volleyDelay();b.pattern++
 }
 if(e.gate&&e.t>=e.gate.at){
  for(let j=0;j<6;j++)if(j!==e.gate.gap){
   for(const y of [-34,34])e.orbs.push({x:1610+(y+34)*1.5,y:echoRows[j]+y,vx:-355,vy:0,gap:e.gate.gap})
  }
  e.gate=null
 }
 if(s>=b.call){
  const i=b.summons||0;
  const role=b.late?[2,1,0][i % 3]:2;
  formation(e,role,[1,4,2][i%3],true);
  b.call=s+(b.late?5.6:9)*volleyDelay();b.summons=i+1;
  e.drops.push({x:1290,y:b.y,t:e.t});
  echoMessage(['换路重敌，跟随目标直射','三路各两只，切换散射','同路四连，切换穿透'][role])
 }
}
function echoMotion(e,beat,dt){
 const dx=e.drag?e.drag.x-e.x:+e.keys.has('ArrowRight')-e.keys.has('ArrowLeft');
 const dy=e.drag?e.drag.y-e.y:+e.keys.has('ArrowDown')-e.keys.has('ArrowUp');
 const force=[-136,52,246,0][beat]*(e.gust>e.t?1.55:1);
 e.wind+=(force-e.wind)*(1-Math.exp(-dt*7));
 e.offset=(e.offset||0)+dt*e.wind*1.45;
 if(e.boss&&(e.y<253||e.y>741))e.sticky=e.t+1.15;
 const speed=dt*555*(e.sticky>e.t?.46:1);
 const scale=e.drag?Math.min(1,speed/(Math.hypot(dx,dy)||1)):speed/Math.max(1,Math.hypot(dx,dy));
 e.x=Math.min(1140,Math.max(88,e.x+dx*scale+e.wind*dt));e.y=Math.min(806,Math.max(190,e.y+dy*scale))
}
function echoTick(dt){
 // Keep high speed plasma bolts inside the collision window on slower phones.
 const steps=Math.ceil(dt*30);
 for(let i=0;i<steps;i++)echoStep(dt/steps)
}
function echoStep(dt){
 const e=echo;if(e.state!=='run')return;
 const t=e.t+=dt,beat=echoBeat(t),mic=echoMic;
 if(mic&&t>=mic.next){
  mic.next=t+.08;mic.an.getFloatTimeDomainData(mic.data);
  [e.volume,e.pitch]=echoPitch(mic.data,mic.context.sampleRate)
 }
 const power=mic?echoEnergy(e.pitch,e.volume):Number(e.keys.has('Space')||e.hold!=null);
 if(t>=e.rest){
  e.charge=clamp(e.charge+dt*(power?power*(beat===1?1.4:beat===3?.6:1):-.16));
  if(e.charge>=1-1e-8){
   e.charge=0;e.boost=t+2.6;e.rest=t+5;e.rings.push({x:e.x,y:e.y,t});
   echoMessage('共鸣！攻击变宽，伤害翻倍，冲击波清除飞弹。')
  }
 }
 echoDirector(e,dt);echoMotion(e,beat,dt);
 function hitPlayer(){
  if(t<e.immune)return;
  e.hp--;e.immune=t+1.05;e.sparks.push({x:e.x,y:e.y,t,color:'#ff8979'})
 }
 const boosted=t<e.boost;
 if(t>=e.shot){
  e.shot=t+echoInterval[e.role];
  for(const v of e.role===1?[-118,0,118]:[0]){
   e.bolts.push({x:e.x+39,y:e.y,v,offset:0,role:e.role,dmg:[11,12,10][e.role]*(boosted?2:1),r:[12,13,36][e.role]*(boosted?2.2:1),hit:new Set()})
  }
 }
 for(const a of e.orbs){
  a.x+=dt*(a.vx+.22*e.wind);a.y+=dt*(a.vy+(a.curve||0)*Math.sin((t-(a.born||0))*4));
  if(e.rings.some(r=>Math.hypot(a.x-r.x,a.y-r.y)<(t-r.t)*1440)){a.gone=true;continue}
  if(Math.hypot(a.x-e.x,a.y-e.y)<52){a.gone=true;hitPlayer()}
 }
 for(const f of e.foes)if(f.k!=='boss'){
  f.x-=dt*(f.speed-.48*e.wind);
  const p=clamp((t-f.born-1.4)/.94);
  f.y=echoRows[f.lane]+(echoRows[f.dest]-echoRows[f.lane])*p*p*(3-2*p);
  if(f.x<42||Math.hypot(f.x-e.x,f.y-e.y)<68){f.gone=true;hitPlayer()}
 }
 for(const b of e.bolts){
  b.x+=dt*[1740,1120,1180][b.role];
  const offset=Math.min(1,b.offset+dt*3.6);
  b.y+=b.v*(offset-b.offset);b.offset=offset;
  for(const f of e.foes){
   if(f.gone||f.hp<=0||b.hit.has(f)||Math.hypot(f.x-b.x,f.y-b.y)>b.r+(f.k==='boss'?86:42))continue;
   f.hp-=(f.k==='boss'&&b.role===1?b.dmg*.5:b.dmg);f.hit=t;b.hit.add(f);if(b.role!==2){b.gone=true;break}
  }
 }
 for(const a of e.rings){
  const r=(t-a.t)*1440;
  for(const b of e.orbs)if(Math.hypot(b.x-a.x,b.y-a.y)<r)b.gone=true;
  for(const f of e.foes)if(!f.gone&&f.wave!==a&&Math.hypot(f.x-a.x,f.y-a.y)<r){f.wave=a;f.hp-=28;f.hit=t}
 }
 for(const f of e.foes)if(f.hp<=0&&!f.gone){
  e.kills++;if(f.k==='boss'||f.k==='g'||!e.drops.some(d=>t-d.t<1.1))e.drops.push({x:f.x,y:f.y,t});e.sparks.push({x:f.x,y:f.y,t,color:'#ffcf56'})
 }
 for(const d of e.drops){
  const dist=Math.hypot(d.x-e.x,d.y-e.y);
  if(dist<87){d.gone=true;e.atp+=25;continue}
  if(dist<385){d.x+=(e.x-d.x)*dt*6;d.y+=(e.y-d.y)*dt*6}else d.x-=dt*(169-.28*e.wind)
 }
 e.drops=e.drops.filter(d=>d.x>0&&!d.gone);e.foes=e.foes.filter(f=>!f.gone&&f.hp>0);
 e.bolts=e.bolts.filter(b=>!b.gone&&b.x<1710&&b.y>111&&b.y<870);
 e.orbs=e.orbs.filter(b=>!b.gone&&b.x>0&&b.y>132&&b.y<850);
 e.rings=e.rings.filter(a=>t-a.t<1.23);e.sparks=e.sparks.filter(a=>t-a.t<.58);
 if(e.hp>0&&e.stage===1&&e.boss.hp<=0){
  e.boss=null;e.stage=2;e.next=0;e.elapsed=0;e.orbs=[];e.gate=null;e.atp+=75;
  echoMessage('第一阶段结束，补给 50 ATP。留意复发前的增援！')
 }
 if(e.hp<=0||e.boss&&e.boss.hp<=0){
  e.state=e.hp>0?'won':'lost';stopMic();
  if(e.state==='won'){if(arcadeRun)arcadeWin();else recordClear(40)}
 }
}

// Cartoon focus anchored to the edge of the laryngeal wall.
function echoFocus(b,t){
 const size=b.late?304:262;
 const pulse=1+.04*Math.sin(t*5);
 c.save();c.translate(b.x,b.y);
 for(const [color,w] of [['#391940',95],['#af3559',83],['#ff8c86',55],['#ffc9ab',14]]){
  c.strokeStyle=color;c.lineWidth=w;c.beginPath();
  c.moveTo(38,0);c.bezierCurveTo(100,-32,130,34,210,0);c.stroke()
 }
 if(b.late){
  for(let sign of [-1,1])airArt('pap',74,sign*93,149,t+sign)
 }
 if(b.next-echo.elapsed<.48)ring(c,0,0,size*.41,'#ffdb7a',7);
 airArt('pap',0,0,size*pulse,t,t-b.hit||10);
 if(t-b.hit<.12)ring(c,0,0,101,'#ffefcf',6);
 c.restore()
}
function echoHazards(e,t){
 if(e.boss)for(const row of [0,5]){
  const y=echoRows[row];
  panel(c,-10,y-51,1692,102,20,'#db9b333a','#efc65b88',3);
  c.save();c.globalAlpha=.64;
  for(let i=0;i<16;i++)airArt('plug',56+i*105,y,120,t+.8*i);
  c.restore()
 }
 if(e.gate||e.orbs.some(a=>a.gap!=null)){
  const y=echoRows[(e.gate||e.orbs.find(a=>a.gap!=null)).gap];
  panel(c,-20,y-53,1712,106,12,'#66ffc440','#9effc3',4);
  txt(c,'弹墙缺口',815,y,30,'#c1ffbc',6)
 }
 const next=!e.boss&&echoSets[e.stage/2][e.next];
 if(next&&next[0]-e.elapsed<=1.55){
  const [,role,r]=next;
  for(const lane of role===1?[r-1,r,r+1]:[r]){
   panel(c,1340,echoRows[lane]-29,310,58,18,'#103651ed','#82f7ff',3);
   line(['单体  ·  1 直射','三路  ·  2 散射','纵队  ·  3 穿透'][role],1495,echoRows[lane],27,289,'#ccffff')
  }
 }
}
function echoWater(t,beat){
 c.fillStyle=grad(0,941,'#081b3c','#154659','#0a2144');c.fillRect(0,0,1672,941);
 const glow=['#69f4eb','#ffe180','#ffbba5','#caabfa'][beat];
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
  const x=(i*379+echo.offset*(1+i%4*.17)+181000)%1810,y=echoRows[i%6]+31*Math.sin(t+i*1.7);
  oval(c,x,y,3+i%9,2.2,glow+'60');
  if(i<24&&Math.abs(echo.wind)>45){
   const d=echo.wind>0?1:-1;c.beginPath();c.moveTo(x,y-9);c.lineTo(x+d*15,y);c.lineTo(x,y+9);
   c.strokeStyle=glow+'97';c.lineWidth=4;c.stroke()
  }
 }
}
function echoScene(){
 const e=echo,t=e.t,beat=echoBeat(t),active=t<e.boost;
 echoWater(t,beat);echoHazards(e,t);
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
  if(f.k==='boss')echoFocus(f,t);
  else{
   foePic(f.k,f.x,f.y+Math.sin(6*t+f.x*.007)*6,f.k==='g'?128:106);
   if(f.dest!==f.lane&&t-f.born<1.5)txt(c,f.dest<f.lane?'↑':'↓',f.x,f.y-52,42,'#ffe477',6);
   if(f.hp<f.max&&f.hp>0)panel(c,f.x-37,f.y+46,Math.max(7,74*f.hp/f.max),7,3,'#ff9c87','#73283c',2);
   if(t-f.hit<.14)ring(c,f.x,f.y,53,'#fff3af',6)
  }
 }
 for(const a of e.orbs){
  oval(c,a.x,a.y,21,21,'#ff706655');oval(c,a.x,a.y,14,14,'#ff5369');oval(c,a.x,a.y,9,9,'#fff3d5')
 }
 const {x,y}=e,age=t-e.shot+echoInterval[e.role];
 if(e.sticky>t){ring(c,x,y,64,'#ffca57',6);txt(c,'黏住减速',x,y-66,22,'#ffdc71',5)}
 for(let i=-1;i<=1;i++)oval(c,x-48,y+i*21,46+15*Math.sin(t*10+i),8,active?'#ffef9d':'#63eff396');
 if(active||t<e.immune)ring(c,x,y,80+5*Math.sin(t*12),active?'#ffea87':'#ff8999',6);
 c.save();if(t<e.immune)c.globalAlpha=.63;
 if(e.role===0)actor(c,9,x,y,t,'idle',0,.86,false,true);
 if(e.role===1)cryptPortrait(16,x,y,150,t,age);
 if(e.role===2)airArt(18,x,y,144,t,age);c.restore();
 for(const a of e.sparks)burst(c,a.x,a.y,(t-a.t)/.6,a.color);
 panel(c,0,0,1672,128,2,'#09273e','#528192',3);
 line(arcadeRun?arcadeLabel(4):'4-10   声浪突围',148,38,31,275,'#ffe394');
 for(let i=0;i<e.maxHP;i++)panel(c,29+i*246/e.maxHP,75,246/e.maxHP-8,19,8,i<e.hp?'#ff8783':'#213f50','#e7b599',2);
 for(const [i,k] of echoActors.entries()){
  const a=299+i*277,on=e.role===i,over=zone(a,15,263,96,()=>echoSwitch(i));
  panel(c,a,15,263,96,21,on?'#fff0bd':over?'#236d7e':'#113e54',on?'#ffa952':'#52afa9',3);
  portrait(k,a+48,61,80);
  line((i+1)+' '+deck[k][0],a+171,42,25,165,on?'#592f17':'#ffefbe');
  line(echoStyles[i],a+171,80,23,165,on?'#22606a':'#a3ede5')
 }
 pic(c,'atp',1160,42,52);line(e.atp,1220,44,32,88,'#ffe98a');line('切换 25',1195,87,24,126,'#fdefbc');
 button(1280,28,206,68,e.mic,toggleMic,echoMic?'pink':'cream',25);
 button(1496,28,154,68,'暂停',pauseEcho,'navy',26);
 if(e.boss){
  panel(c,493,143,686,41,19,'#361e40','#ffbdab',3);
  const hp=clamp(e.boss.hp/e.boss.max);
  if(hp>.05)panel(c,498,148,676*hp,31,15,'#e25875','#fc9179',2);
  txt(c,'喉乳头状瘤 · '+(e.boss.late?'复发':'初现')+'   '+Math.ceil(hp*100)+'%',836,164,24,'#ffffff',4)
 }
 panel(c,0,856,1672,85,1,'#09273e','#60b0b6',3);
 line(['← 吸气 · 左推','→ 发声 · 加快蓄力','咳嗽 · 强推 →→','干燥 · 蓄力减慢'][beat],161,898,26,289,'#ffe590');
 line(t<e.until?e.msg:(e.boss?'上下两路黏液减速，留意弹幕预警。':echoMic?'轻哼即可蓄力，音高和响度都会影响速度。':'方向键或拖动移动，靠近 ATP 自动收集。'),678,899,23,726,'#eafffe');
 const status=active?'共鸣强化':t<e.rest?'冷却 '+Math.ceil(e.rest-t)+' 秒':'蓄力 '+Math.floor(e.charge*100)+'%';
 line(status+(e.pitch?'  '+e.pitch+' Hz':''),1177,883,22,238,'#fffbd6');
 panel(c,1064,905,232,14,7,'#042335','#98f8f1',2);
 const fill=t<e.rest?(1-(e.rest-t)/5):e.charge;
 if(fill>.06)panel(c,1065,906,230*fill,12,6,echoMic?'#ff75b6':t<e.rest?'#77d8cf':'#ffdf68','#ffffff',1);
 panel(c,1320,869,331,59,20,echoMic?'#ff9dcc':e.hold!=null||e.keys.has('Space')?'#ffc36e':'#75deff','#fcf4cc',3);
 line(echoMic?(e.pitch?'声控中  ·  响度 '+Math.round(e.volume*100)+'%':'声控模式  ·  请轻哼'):'长按蓄力  /  空格',1485,900,26,310);
 if(e.state==='run')return;
 zones=[];shade(.62);
 const intro=e.state==='intro',pause=e.state==='pause',win=e.state==='won';
 plate(297,187,1078,569);
 title(intro?(arcadeRun?arcadeLabel(4):'4-10   声浪突围'):pause?'已暂停':win?'声浪突围成功！':'声道失守',836,269,53);
 const info=intro?['方向键或拖动移动，自动射击。按 1 / 2 / 3 或点头像切换，花 25 ATP。','单体用直射，三路用散射，纵队用穿透。吸气向左推，咳嗽向右推。',echoMic?'粉色声控已开启，仅靠声音蓄力。轻哼即可，无需喊叫。':'推荐开启麦克风体验声控。按键模式可长按空格或右下角蓄力。','音高和响度共同影响蓄力，声音仅在本机分析，暂停即关闭。']:
 pause?['浆细胞集中打首领，中性粒细胞散射，纤毛细胞穿透敌群。','冲击波清弹并造成 28 点伤害，随后 2.6 秒攻击变宽、伤害翻倍。','麦克风已关闭，继续游戏后可重新开启。']:
 ['击破 '+e.kills+' 个目标    ·    用时 '+Math.floor(t)+' 秒    ·    剩余 '+e.hp+' 体力',win?'已守住六条声道，下一站是宫颈转化区。':'跟住敌人的高度，留意吸气时的加速。','HPV 6、11 型可引起喉乳头状瘤，通常为良性，可复发。'];
 if(intro&&e.mic==='点击重试')info[3]='麦克风不可用，长按空格或右下角也可触发共鸣。';
 info.forEach((msg,i)=>line(msg,836,358+i*61,27,990,i===2?'#ffe594':'#d8fff4'));
 button(350,614,264,79,arcadeRun?arcadeTitle():'第四章',arcadeRun?openArcade:voiceMenu,'cream',29);
 if(intro)button(646,614,380,79,e.mic==='麦克风关'?'开启麦克风（推荐）':echoMic?'改用按键':e.mic,toggleMic,echoMic?'pink':'teal',29);
 else if(pause||win)button(646,614,380,79,'重新挑战',openEcho,'teal',30);
 else button(646,614,380,79,'查看玩法',openEcho,'teal',30);
 button(1059,614,263,79,intro?(echoMic?'声控开始':e.mic==='等待授权'?'等待授权':'按键开始'):pause?'继续':win?'第五章':'再试一次',()=>{if(e.mic==='等待授权')return;if(win)zoneMenu();else if(pause)pauseEcho();else{if(!intro)openEcho();echo.state='run'}},'gold',30)
}
