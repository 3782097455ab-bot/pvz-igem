const {vm,source,scope}=require('./test.cjs');
vm.runInNewContext(source+`
ready.then(()=>{
 for(const k in imgs)imgs[k]=imgs[k].im;
 const shot=name=>{render();if(capture)save(c,'第四章-'+name)};
 const sim=sec=>{for(let i=0;i<Math.round(sec*30);i++)tick(1/30)};
 const buf=new Float32Array(2048);
 assert.equal(echoPitch(buf,48000)[0],0);
 for(let i=0;i<buf.length;i++)buf[i]=.1*Math.sin(i*Math.PI*440/48000);
 assert(Math.abs(echoPitch(buf,48000)[1]-220)<2);
 function signal(hz,amp){
  for(let i=0;i<buf.length;i++)buf[i]=amp*Math.sin(i*Math.PI*2*hz/48000);
  const [level,pitch]=echoPitch(buf,48000);assert(Math.abs(pitch-hz)<4);return echoEnergy(pitch,level)
 }
 const low=signal(110,.018),high=signal(330,.018),loud=signal(330,.15);
 assert(low<high&&high<loud&&loud<.71&&low>.2);
 console.log('voice',low,high,loud);
 openEcho();echo.state='run';
 const e=echo;
 formation(e,1,3);assert.deepEqual(e.foes.map(f=>f.lane),[2,3,4,2,3,4]);
 e.foes=[];formation(e,2,4);assert.equal(e.foes.length,4);assert(e.foes.every(f=>f.lane===4));
 e.x=600;echoMotion(e,0,.2);assert(e.x<600);echoMotion(e,2,.2);assert(e.x>600);
 e.boss={};e.y=202;echoMotion(e,1,.03);assert(e.sticky>1);
 openEcho();shot('声浪说明');clickAt(1170,650);
 echoSwitch(1);echoSwitch(2);echoSwitch(0);echoSwitch(2);assert.equal(echo.role,0);assert.equal(echo.atp,0);
 sim(2);pauseEcho();sim(1);assert(echo.t<2.1);pauseEcho();sim(75);
 assert.equal(echo.state,'lost');render();clickAt(1180,660);

 for(const stage of [0,2]){
  openEcho();echo.state='run';echo.stage=stage;startFocus(echo);
  const hp=stage===0?690:855;
  assert.equal(echo.boss.hp,hp);
  echo.shot=10;echo.keys.add('Space');echo.charge=.99;
  sim(1.2);assert.equal(echo.boss.hp,hp-28);
 }
 function trial(fixed,delay,photo=false,amp=0){
  openEcho();echo.state='run';const e=echo;
  if(amp){
   signal(220,amp);e.mic='麦克风开';
   echoMic={context:{sampleRate:48000,close:()=>Promise.resolve()},stream:{getTracks:()=>[]},an:{getFloatTimeDomainData:data=>data.set(buf)},data:new Float32Array(2048),next:0}
  }
  let next=0,last=0,swaps=0,middle=0,final=0,bonus=0;
  for(let i=0;i<5400&&e.state==='run';i++){
   if(e.t>=next){
    const f=e.foes.filter(f=>f.x>e.x-22).sort((a,b)=>a.x-b.x)[0];
    const pick=fixed??f?.role??0;
    if(f){
     const aim=pick===1&&f.role===1?echoRows[f.group]:f.y;
     e.drag={x:225,y:aim};
     echoSwitch(pick);if(last!==e.role)swaps++;last=e.role
    }
    next=e.t+delay
   }
   if(!amp)e.keys.add('Space');tick(1/30);
   assert(Number.isFinite(e.y)&&e.foes.every(f=>Number.isFinite(f.y)));
   if(!middle&&e.stage===2)middle=e.t;
   if(!final&&e.stage===3)final=e.t;
   if(amp===.1&&i===378)shot('声控模式');
   if(photo&&i===378)shot('声浪突围');
   if(photo&&i===1020)shot('喉乳头状瘤');
   if(photo&&e.orbs.some(o=>o.gap!=null&&o.x<1180)&&!bonus++){shot('复发弹幕')}
  }
  const r=[fixed??'switch',delay,e.state,e.hp,e.atp,e.kills,swaps,middle.toFixed(1),final.toFixed(1),e.t.toFixed(1)];
  console.log(...r);return r
 }
 for(const strategy of [0,1,2,null])for(const delay of [.15,.3,.5])trial(strategy,delay);
 for(const amp of [.02,.1]){console.log('220 Hz, amplitude',amp);assert.equal(trial(null,.3,false,amp)[2],'won')}
 cleared=39;const r=trial(null,.3,true);
 assert.equal(r[2],'won');assert(r[7]>31&&r[8]-r[7]>=24&&r[9]>84&&r[9]<108);
 assert.equal(localStorage.getItem('epiwatch.campaign'),'40');
 render();clickAt(1180,648);assert.equal(page,'levels');assert.equal(chapterTab,5)
})`,scope)
