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
 openEcho();shot('声浪说明');clickAt(1170,650);
 echoSwitch(1);echoSwitch(2);echoSwitch(0);assert.equal(echo.role,2);assert.equal(echo.atp,0);
 sim(2);pauseEcho();sim(1);assert(echo.t<2.1);pauseEcho();sim(75);
 assert.equal(echo.state,'lost');render();clickAt(1180,660);
 for(let i=0;i<3000&&echo.state==='run';i++){
  const e=echo;
  const f=e.foes.filter(f=>f.x>e.x).sort((a,b)=>a.x-b.x)[0];
  if(f)e.drag={x:247,y:f.y};
  e.keys.add('Space');
  tick(1/30);
  if(i===340||i===460||i===600)echoSwitch(i===340?1:i===460?2:0);
  if(i===438)shot('声浪突围');if(i===1392)shot('回声兽')
 }
 console.log(echo.state,echo.hp,echo.atp,echo.kills,echo.t);
 assert.equal(echo.state,'won');assert.equal(localStorage.getItem('epiwatch.voice.10'),'1');
 render();clickAt(1180,648);assert.equal(page,'zone')
})`,scope)
