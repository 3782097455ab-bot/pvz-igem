'use strict';
function render(){
 zones=[];
 ({home,levels,pick:picker,book,rules,prize,battle})[page]();
 
 if(page==='battle'&&phase==='plan'&&!paused)button(180,145,152,42,'重新选卡',openPicker,'cream',20);
 world.style.cursor=page==='battle'||zones.some(z=>hit(z.x,z.y,z.w,z.h))?'pointer':'default'
}
function tick(dt){
 animTime+=dt;
 if(page==='battle'){
  update(dt);if(phase==='done')victory()
 }
}
function frame(ms){
 const dt=Math.max(0,Math.min(.08,(ms-previous)/1000));previous=ms;
 tick(dt);render();requestAnimationFrame(frame)
}
function clickAt(x,y){
 pointer=[x,y];
 const z=zones.slice().reverse().find(v=>hit(v.x,v.y,v.w,v.h));
 if(z)z.action();
 else if(page==='battle'&&!paused)place(x,y);
 render()
}
world.onclick=e=>{if(readyState)clickAt(...point(e))};
world.onpointerdown=()=>pressed=true;
world.onpointerup=()=>pressed=false;
world.onpointermove=e=>{pointer=point(e)};
world.onpointerleave=()=>{pointer=[-1,-1];pressed=false};
document.addEventListener('keydown',e=>{
 if(!readyState||e.repeat)return;
 if(e.key==='f'||e.key==='F'){if(document.fullscreenElement)document.exitFullscreen();else world.requestFullscreen?.();return}
 if(page==='battle'&&phase!=='lost'&&(e.code==='Space'||e.key==='Escape')){
  e.preventDefault();
  if(e.key==='Escape'&&(sel>=0||focus||carrier)){sel=-1;carrier=null;focus=null}
  else pause(!paused)
 }else if(e.key==='Escape'&&page!=='home'&&page!=='prize')go(page==='book'?backPage:'home')
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&page==='battle'&&phase==='play')pause(true)});
ready.then(()=>{readyState=true;$('#loading').hidden=true;requestAnimationFrame(frame)}).catch(()=>{$('#loading').textContent='素材加载失败，请完整解压并保留 assets 文件夹。'});

