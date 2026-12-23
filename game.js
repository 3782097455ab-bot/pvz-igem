'use strict';
function render(){
 zones=[];
 ({arcade:arcadeScene,arcadeWin:arcadeResult,king:kingScene,echo:()=>echoScene(),finale:finaleScene,home,levels,pick:picker,book,rules,prize,battle,sprint:sprintScene,guide:guideScene,tutorial:lessonScene,bio:bioScene})[page]();

 if(page==='battle'&&phase==='plan'&&!paused)button(180,145,152,42,'重新选卡',openPicker,'cream',20);
 drawTurn();
 if(isPaused())settingsButton();
 if(settings)preferences();
 syncMusic();
 world.style.cursor=page==='sprint'&&sprint.state==='run'&&pointer[1]>180?'none':page==='battle'||page==='king'&&king.mode==='field'||zones.some(z=>hit(z.x,z.y,z.w,z.h))?'pointer':'default'
}
function tick(dt){
 animTime+=dt;if(settings)return;
 if(page==='tutorial')lessonTick(dt);
 if(page==='king')kingTick(dt);
 if(page==='echo')echoTick(dt);
 if(page==='finale')stepFinal(dt);
 if(page==='sprint')stepSprint(dt);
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
 else if(settings)return;
 else if(page==='sprint')tapSprint(x,y);
 else if(page==='king')kingTap(x,y);
 else if(page==='battle'&&!paused)place(x,y);
 render()
}
world.onclick=e=>{if(page==='king'&&king.skip){king.skip=false;return}if(page==='echo'&&echo.swipe!=null&&echo.swipe===e.pointerId)return;if(readyState)clickAt(...point(e))};
world.onpointerdown=e=>{
 unlockMusic();
 if(settings){pointer=point(e);dragVolume=hit(626,366,553,74);if(dragVolume){world.setPointerCapture?.(e.pointerId);setVolume(pointer[0])}return}
 if(page==='king')return kingRiftDown(e);
 pressed=true;

 if(page==='echo'){echo.swipe=null;echoDown(e)}
 if(page==='sprint'&&sprint.state==='run'){
  const [x,y]=point(e);
  if(y>180){world.setPointerCapture?.(e.pointerId);startStroke(x,y,e.pointerId)}
 }
};
world.onpointerup=e=>{dragVolume=false;if(settings)return;if(page==='king')return kingRiftUp(e);if(page==='echo')echoUp(e);pressed=false;endStroke(e.pointerId,...point(e))};
world.onpointercancel=e=>{dragVolume=false;if(settings)return;if(page==='king')king.drag=null;if(page==='echo')echoUp(e);pressed=false;if(page==='sprint')sprint.stroke=null};
world.onpointermove=e=>{pointer=point(e);if(dragVolume)setVolume(pointer[0]);if(settings)return;if(page==='echo'&&echo.drag?.id===e.pointerId)[echo.drag.x,echo.drag.y]=pointer};
world.onpointerleave=()=>{pointer=[-1,-1];pressed=false};
document.addEventListener('keydown',e=>{
 if(!readyState||e.repeat)return;
 unlockMusic();
 if(settings){if(e.key==='Escape')settings=false;return}
 if(e.key==='Escape'&&['bio','tutorial','guide'].includes(page))return go(page==='bio'?'book':arcadeRun?'arcade':'levels');
 if(e.key==='Escape'&&page==='arcadeWin')return openArcade();
 if(page==='king')return kingKeyPress(e);
 if(e.key==='f'||e.key==='F'){if(document.fullscreenElement)document.exitFullscreen();else world.requestFullscreen?.();return}
 if(page==='echo'){echoKey(e);return}
 if(page==='finale'&&(e.code==='Space'||e.key==='Escape')){e.preventDefault();pauseFinal();render();return}
 if(page==='sprint'&&(e.code==='Space'||e.key==='Escape')){e.preventDefault();pauseSprint();return}
 if(page==='battle'&&phase!=='lost'&&(e.code==='Space'||e.key==='Escape')){
  e.preventDefault();
  if(e.key==='Escape'&&(sel>=0||focus||carrier||gear.pick>=0)){gear.pick=-1;sel=-1;carrier=null;focus=null}
  else pause(!paused)
 }else if(e.key==='Escape'&&page!=='home'&&page!=='prize')go(page==='book'?backPage:'home')
});
document.addEventListener('keyup',e=>{if(page==='echo')echo.keys.delete(e.code)});
function suspendEcho(){
 if(page==='king')kingMicStop();
 if(page==='echo'){if(echo.state==='run')pauseEcho();else stopMic()}
}
window.addEventListener?.('pagehide',suspendEcho);
window.addEventListener?.('blur',()=>{if(page==='echo'&&echo.mic!=='等待授权')suspendEcho()});
document.addEventListener('visibilitychange',()=>{
 syncMusic();
 if(document.hidden)suspendEcho();
 if(document.hidden&&page==='king'&&king.mode==='field'&&phase==='play')pause(true);
 if(document.hidden&&page==='finale'&&extra.state==='run')pauseFinal();
 if(document.hidden&&page==='sprint'&&sprint.state==='run')pauseSprint();if(document.hidden&&page==='battle'&&phase==='play')pause(true)});
ready.then(()=>{readyState=true;openRoute();window.gameLoader?.finish();requestAnimationFrame(frame)}).catch(()=>{window.gameLoader?.error()});
