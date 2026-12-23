'use strict';
let settings=false,english=false,musicOn=true,volume=.35,dragVolume=false;
const both=(zh,en)=>english?en:zh;
try{
 english=localStorage.getItem('epi.lang')==='en';
 musicOn=localStorage.getItem('epi.bgm')!=='off';
 const v=localStorage.getItem('epi.volume');if(v!==null&&Number.isFinite(+v))volume=clamp(+v)
}catch{}
function savePrefs(){
 try{localStorage.setItem('epi.lang',english?'en':'zh');localStorage.setItem('epi.bgm',musicOn?'on':'off');localStorage.setItem('epi.volume',String(volume))}catch{localOK=false}
}
function localizePage(){
 document.title=both('上皮守望 · 微观防线','Epithelial Guard · HPV Defense');
 if(document.documentElement)document.documentElement.lang=english?'en':'zh-CN';
 world.setAttribute?.('aria-label',both('上皮守望，点击操作','Epithelial Guard. Tap or click to play.'))
}
const soundtrack=['00-menu','01-skin','02-lymph','03-crypt','04-voice','05-junction','06-boss'];
const jukebox={tracks:[],track:-1,player:null,unlocked:false,ctx:null,gain:null,clip:null};
function unlockMusic(){
 const j=jukebox;
 j.unlocked=true;j.blocked=false;
 if(musicOn&&!j.ctx&&window.AudioContext&&(location.protocol!=='file:'||window.offlineMusic)){
  try{
   j.ctx=new AudioContext();j.gain=j.ctx.createGain();j.gain.connect(j.ctx.destination);
  }catch{j.ctx=null}
 }
 if(j.ctx&&j.ctx.state!=='running')j.ctx.resume().catch(()=>{});
 syncMusic()
}
function pauseClip(){
 const j=jukebox,b=j.clip;
 if(!b?.source)return;
 b.offset=(j.ctx.currentTime-b.start)%b.buffer.duration;
 b.source.stop();b.source.disconnect();b.source=null
}
async function loadClip(url){
 const j=jukebox,b=j.clip={offset:0};
 try{
  const res=await fetch(url);
  if(!res.ok)throw Error('Unavailable track');
  const buffer=await j.ctx.decodeAudioData(await res.arrayBuffer());
  if(j.clip!==b)return;
  b.buffer=buffer
 }catch{
  if(j.clip!==b)return;
  j.player=new Audio(url);j.player.loop=true
 }
 syncMusic()
}
function trackNumber(){
 if(page==='king'||(page==='bio'||page==='book')&&backPage==='king')return 6;
 if(page==='arcadeWin')return arcadeRun.n;
 if(page==='guide')return guideNo===5?6:guideNo;
 if(page==='echo')return 4;
 if(page==='finale')return extra.n;
 if(page==='sprint'||page==='tutorial')return 1;
 if(['pick','battle','prize'].includes(page))return biome+1;
 if((page==='book'||page==='bio')&&backPage==='pick')return biome+1;
 return 0
}
function isPaused(){
 return page==='king'||page==='battle'?paused:page==='sprint'?sprint.state==='pause':page==='finale'?extra.state==='pause':page==='echo'&&echo.state==='pause'
}
function syncMusic(){
 const j=jukebox,n=trackNumber();
 if(!j.unlocked)return;
 if(j.track!==n){
  pauseClip();j.clip=null;j.player?.pause();j.player=null;j.track=n;j.blocked=false
 }
 if(!musicOn||document.hidden||isPaused()||echoMic||page==='king'&&king.mic){
  pauseClip();if(j.player&&!j.player.paused)j.player.pause();return
 }
 if(!j.player&&!j.clip){
  const file=soundtrack[n]+'.mp3',url=window.offlineMusic?.[file]||'assets/'+file;
  if(!j.tracks.length&&j.ctx)return void loadClip(url);
  j.player=new Audio(j.tracks[n]||j.tracks[0]||url);j.player.loop=true
 }
 if(j.player){
  const a=j.player;
  if(a.volume!==volume)a.volume=volume;
  if(a.paused&&!j.blocked)a.play().catch(e=>{if(j.player===a&&e.name!=='AbortError')j.blocked=true});
  return
 }
 const b=j.clip;
 if(!b.buffer)return;
 if(j.gain.gain.value!==volume)j.gain.gain.value=volume;
 if(b.source)return;
 b.source=j.ctx.createBufferSource();b.source.buffer=b.buffer;b.source.loop=true;
 b.source.connect(j.gain);b.start=j.ctx.currentTime-b.offset;b.source.start(0,b.offset)
}
function chooseTracks(){
 const input=document.createElement('input');input.type='file';input.accept='audio/*';input.multiple=true;
 input.onchange=()=>{
  if(!input.files?.length)return;
  const j=jukebox;
  j.player?.pause();j.tracks.forEach(url=>URL.revokeObjectURL(url));
  j.tracks=Array.from(input.files).slice(0,7).map(f=>URL.createObjectURL(f));j.track=-1;j.blocked=false;
  musicOn=true;savePrefs();unlockMusic()
 };
 input.click()
}
function settingsButton(){
 const x=1578,y=86;
 const hover=zone(x-51,y-51,102,102,()=>{settings=true});
 c.save();c.translate(x,y);oval(c,0,5,47,47,'#082234');oval(c,0,0,46,46,grad(-45,90,'#369ba6','#103146'));ring(c,0,0,45,hover?'#fff':'#ffdd92',4);
 c.rotate(hover?.2:0);for(let i=0;i<8;i++){c.rotate(PI/4);panel(c,-6,-30,12,17,3,'#fff3c4','',0)}
 ring(c,0,0,16,'#fff3c4',11);c.restore()
}
function setVolume(x){volume=Math.round(100*clamp((x-652)/505))/100;savePrefs();syncMusic()}
function preferences(){
 zones=[];shade(.69);plate(336,123,1000,695);
 title(both('游戏设置','Settings'),836,214,53);
 line(both('背景音乐','Music'),424,316,32,360,'#ffedbe','left');
 button(983,283,254,69,musicOn?both('已开启','On'):both('已关闭','Off'),()=>{musicOn=!musicOn;savePrefs();unlockMusic()},musicOn?'teal':'navy',27);
 line(both('音量','Volume'),424,403,28,211,'#dafdff','left');
 panel(c,650,395,509,16,8,'#062534','#57979a',2);
 if(volume)panel(c,652,397,505*volume,12,6,'#53ebd9','',0);
 oval(c,652+505*volume,403,19,19,'#ffdf87');line(Math.round(volume*100)+'%',1216,403,25,100,'#ffedbe');
 zone(626,366,553,74,()=>setVolume(pointer[0]));
 button(423,464,280,61,both('选择本地音乐','Choose music'),chooseTracks,'cream',23);
 para(jukebox.tracks.length?both('本次游戏已加载 '+jukebox.tracks.length+' 首。未指定的场景沿用第一首。','Loaded '+jukebox.tracks.length+' tracks for this session. Empty slots play the first track.'):both('内置 7 首配乐，随场景切换。可按主菜单、五章和最终战的顺序选入本地音乐。','7 built-in tracks. To replace them, choose files in order for the menu, five chapters and final boss.'),733,477,21,509,'#c6f7eb',1.25);
 line(both('语言','Language'),424,619,30,270,'#ffedbe','left');
 for(const [i,label] of ['简体中文','English'].entries())button(720+i*270,582,246,72,label,()=>{english=!!i;localizePage();savePrefs()},english===!!i?'teal':'navy',26);
 button(670,705,332,71,both('完成','Done'),()=>{settings=false},'gold',30)
}
function selectChapter(n){
 closeZone();closeVoice();closeCrypt();switchLanes();chapterTab=n;nodePractice=false;
 go('levels')
}
function canEnter(n){return freePlay||n<=cleared+1||legacyWins.has(n)}
function enterLevel(n){
 if(!canEnter(n))return;
 closeZone();closeVoice();closeCrypt();switchLanes();nodePractice=false;
 chapterTab=Math.ceil(n/10);
 if(n%10===0)return showGuide(chapterTab);
 if(n===1)return beginLesson();
 if(n<=19)launchStage(n);
 else [enterCrypt,enterVoice,enterZone][chapterTab-3](n%10)
}
const specials=['指尖封口','信号接力','隐窝翻翻乐','声浪突围','无声的最后一格'];
function modeButton(){
 button(147,81,261,72,freePlay?both('畅玩模式  ✓','Free Play  ✓'):both('挑战模式','Challenge'),()=>{freePlay=!freePlay},freePlay?'teal':'navy',28);
}
function levels(){
 const ch=chapterTab,base=(ch-1)*10;
 bg(grounds[ch-1]);shade(.46);plate(94,38,1484,850);
 line(both('第'+ '一二三四五'[ch-1]+'章','Chapter '+ch)+'  ·  '+tx(maps[ch-1]),836,117,44,775,'#ffe5a1');
 modeButton();
 button(1324,81,195,72,'主菜单',()=>go('home'),'cream',26);
 line(freePlay?both('全部关卡和伙伴已开放，挑战进度单独保留。','All stages and allies available. Challenge saves stay separate.'):both('逐关解锁伙伴与地图   ·   点左上角可切换到畅玩模式','Clear stages to unlock allies and maps. Tap Challenge for Free Play.'),836,192,23,1220,'#b2e8e6');
 for(let j=0;j<10;j++){
  const n=base+j+1,x=179+(j===9?1:j%3)*453,y=239+Math.floor(j/3)*119;
  const name=j===9?specials[ch-1]:ch<3?chapters[n-1][0]:ch===3?cryptPlan[j].title:(ch===4?voicePlan:zonePlan)[j].name;
  const label=levelCode(n)+'    ';
  if(canEnter(n))button(x,y,408,86,label+tx(name)+(!freePlay&&(n<=cleared||legacyWins.has(n))?'  ✓':''),()=>enterLevel(n),n===cleared+1&&!freePlay||j===9?'gold':'teal',27);
  else{panel(c,x,y,408,84,22,'#102f43','#45808a',3);line(label+both('尚未解锁','Locked'),x+204,y+42,27,354,'#a2cbd1')}
 }
 for(const [i,map] of maps.entries()){
  const x=143+i*280;
  if(i+1===ch){
   panel(c,x,766,266,78,22,'#06263a','#78ded9',3);
   line(tx(map),x+133,806,27,242,'#92fff0')
  }else button(x,756,266,84,tx(map),()=>{chapterTab=i+1},'cream',25)
 }
}
function openRoute(){
 localizePage();
 const hash=window.location?.hash?.slice(1);
 if(hash==='arcade')return openArcade();
 const n={sprint:10,relay:20,reveal:30,echo:40,king:50}[hash];
 if(n){if(!canEnter(n))freePlay=true;enterLevel(n);return}
 const ch={chapter2:2,crypt:3,voice:4,zone:5}[hash];
 if(ch)selectChapter(ch)
}
