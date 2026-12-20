'use strict';
const $=s=>document.querySelector(s), PI=Math.PI, TAU=2*PI,clamp=t=>Math.min(1,Math.max(0,t)),lerp=(a,b,p)=>a+(b-a)*p;
const names=['中和抗体','效应 CD8⁺ T 细胞','树突状细胞','辅助性 CD4⁺ T 细胞','B 细胞','驻留记忆 T 细胞','巨噬细胞','Ⅰ 型干扰素','滤泡树突状细胞','浆细胞','自然杀伤细胞 NK','趋化因子','线粒体','HPV 颗粒','末波旗手'];
const actions=['结合颗粒','识别感染','呈递抗原','传递帮助','识别抗原','原地响应','吞噬残片','局部信号','保留抗原','释放抗体','近身响应','引导移动','产出 ATP','受击','挥旗召集'];
const keys=['antibody','u1','u2','u3','u4','u5','u6','ifn','u8','u9','u10','u11','mito','vstrip','flag'];
const sizes=[113,164,133,143,140,151,173,142,133,163,144,147,148,140,158];
const costs=[25,50,25,25,25,50,25,25,25,75,50,25];
const hues=['#ffd137','#02dcc9','#ff9713','#00d5ff','#ff4f9b','#23cbad','#40dd87','#48fbfe','#fbbc34','#8cadef','#fc523a','#a7df10','#f5ba32','#bc51ea','#fb5345'];
const maps=['手指表皮','引流淋巴结','腭扁桃体隐窝','喉部声带','宫颈转化区'];
const grounds=['bg','m2','m3','m4','m5'];
const imgs={},files={},vectors=['atp','marker','impact','basal','shield','alert'];
const ready=Promise.all([...keys,...grounds,'doctor','tile','flakes','fork','rush','junction','lobber','engulf','barrier','iga',...vectors].map(async k=>{
  const im=imgs[k]=new Image();im.src=files[k]='assets/'+k+(vectors.includes(k)?'.svg':'.png');await im.decode();
}));
function raw(c,id,x,y,w,frame=0,rot=0){
 if(id===14){c.save();c.translate(x,y);c.scale(w/254,w/254);flagSprite(c,frame,-58,44,rot);c.restore();return}
 const icon=id===0||id===7;
 pic(c,keys[id],x,y,w,w*(id===7?.715:1),rot,icon?-1:frame)
}
// Every clip has an independent time in seconds. Sprite frames supply the pose changes.
function actor(c,id,x,y,t,clip='idle',p=0,scale=1,shadow=true,live=false){
 if(id===14)return bannerActor(c,x,y,t,clip,p,scale,shadow);
 c.save();c.translate(x,y);c.scale(scale,scale);
 const w=sizes[id], q=clamp(p), color=hues[id],attack=clip==='act',out=clip==='out',hurt=clip==='hit';
 const breath=Math.sin(t*3.6+id),blink=(t+id*.54)%3.7<.13;
 const wind=attack?Math.sin(PI*clamp(q/.3)):0;
 const thrust=attack?Math.sin(PI*clamp((q-.24)/.68))**.56:0;
 const progress=clamp((q-.3)/.7);
 const mobile=[0,1,10,11,13].includes(id);
 let frame=blink&&id!==6?1:0;
 let dx=0,dy=breath*(id===5?0:3.1),rot=(id===5?0:.03)*breath;
 if(attack){
  frame=q<.1||q>.9?0:q<.3?1:2;
  dx=([0,11].includes(id)?44:mobile?20:0)*thrust-7*wind;
  if(id===13)dx=12*thrust;
  if(id===5)dx=0;
  dy+=wind*5-(id===5?0:6)*thrust;
  rot+=id===0?1.03*thrust:id===5?0:.08*thrust-.09*wind;
  if(id===7||id===3||id===5||id===8||id===12){
   c.save();c.globalAlpha*=1-progress;
   if(q>.27)for(let j=0;j<2;j++)ring(c,0,0,35+(62+j*28)*progress,color,6-j*2);
   c.restore()
  }
  if(id===0&&q<.8){c.save();c.globalAlpha*=clamp((.8-q)*5);raw(c,13,96-23*thrust,3,87,q>.32?2:0);c.restore()}
  if(id===6&&q<.32)for(let i=0;i<3;i++)oval(c,84-26*q+i*8,10-i*8,9,7,'#ff8060');
  if(id===11)for(let i=0;i<4;i++)oval(c,dx-60-i*17,dy+5*Math.sin(i+t*9),6-i,6-i,'#96d628');
 }
 if(hurt){
  frame=id===13?2:1;dx=(id>=13?1:-1)*17*Math.sin(q*PI);
  dy-=Math.sin(q*PI)*10;rot+=.18*Math.sin(PI*q*3)*(1-q)
 }
 if(out){frame=1;rot-=q*.32;dy-=q*q*45;burst(c,0,0,q,color,17,79)}
 if(shadow)oval(c,0,id===12?54:id===7?33:47,w*.29*(out?1-q:1),8,'#5b283742');
 c.save();
 if(out){c.globalAlpha*=clamp((1-q)*1.8);c.beginPath();c.rect(-120,-116,240,232*(1-q*q));c.clip()}
 raw(c,id,dx,dy,w,frame,rot);c.restore();
 if(hurt&&q<.48)pic(c,'impact',id>=13?-39:39,-20,104,104);
 if(attack&&q>.3){
  const side=id>=13?-1:1;
  if([0,1,5,10,13].includes(id)&&progress<.54)pic(c,'impact',side*69,-14,101,101);
  if(!live&&[9,12].includes(id)&&progress>.3){
   const u=(progress-.3)/.7;
   c.save();c.globalAlpha*=clamp((1-progress)*5);
   if(id===9)raw(c,0,44+62*u,-9-31*Math.sin(PI*u),54,0,u*.55);
   else pic(c,'atp',30+48*u,-43-18*Math.sin(PI*u),39,39,u*.5);c.restore()
  }
  
  burst(c,side*47,-9,progress,color,8,52);
 }
 c.restore()
}
const cards=[],modes={loop:'自动轮播',idle:'待机',act:'技能',hit:'受击',out:'消失'};
let mode='loop',modeStart=0;
names.forEach((name,id)=>{
 const div=document.createElement('div');div.className='card';
 div.innerHTML='<canvas width="440" height="254" role="button" tabindex="0" aria-label="回放'+name+'"></canvas><strong>'+name+'</strong><small>'+actions[id]+'</small><a target="_blank" href="'+files[keys[id]]+'">原画 ↗</a>';
 $('#all').append(div);
 const el=div.firstChild,item={ctx:el.getContext('2d'),start:-50};cards.push(item);
 el.onclick=()=>{item.start=performance.now()*.001};el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}}
});
for(const [k,v] of Object.entries(modes)){
 const b=document.createElement('button');b.textContent=v;b.classList.toggle('on',k===mode);
 b.onclick=()=>{mode=k;modeStart=performance.now()*.001;cards.forEach(a=>a.start=-50);$('#modes .on').classList.remove('on');b.classList.add('on')};
 $('#modes').append(b)
}
function drawGallery(t){
 cards.forEach(({ctx:c,start},i)=>{
  const d=t-start,cycle=(t-modeStart+(mode==='loop'?i*.43:0))%6;
  let state=mode,p=(t-modeStart)%2.45;
  if(d<1.15){state='act';p=d/1.15}
  else if(mode==='loop'){
   state=cycle<1.55?'idle':cycle<2.85?'act':cycle<3.9?'idle':cycle<4.4?'hit':cycle<5.2?'idle':'out';
   p=state==='act'?(cycle-1.55)/1.3:state==='hit'?(cycle-3.9)/.5:(cycle-5.2)/.8
  }else if(p>1.32)state='idle';else p/=1.32;
  c.clearRect(0,0,440,254);actor(c,i,i===14?154:210,i===14?178:127,t,state,p,i===14?.965:1.68)
 });
}

