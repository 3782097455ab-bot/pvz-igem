const {vm,source,scope}=require('./test.cjs');
scope.slow=process.argv.includes('--slow');
scope.runs=Number(process.argv.find(a=>a.startsWith('--runs='))?.slice(7)||20);
vm.runInNewContext(source+`
ready.then(async()=>{
 for(const k in imgs)imgs[k]=imgs[k].im;
 function shot(name){render();if(capture)save(c,'第四章-'+name)}
 const sim=sec=>{for(let j=0;j<Math.round(sec*30);j++)tick(1/30)};
 function init(n,mode='normal'){
  enterVoice(n);preset(0);
  if(mode==='legacy'){
   picks=picks.map(i=>i===17?7:i===18?16:i);
   picks=[...new Set(picks)];for(const i of [11,6,7,16])if(picks.length<slots()&&!picks.includes(i))picks.push(i)
  }
  confirmDeck();assert.equal(page,'battle');
  for(const [id,x,r] of larynx.spots){
   const card=mode==='legacy'?(id===17?7:id===18?16:id):id;
   assert(atp>=deck[card][1]&&usable(card));sel=card;place(xs[x],ys[r]);assert.equal(sel,-1)
  }
  start()
 }
 cleared=38;voiceMenu();shot('选关');showBook('levels');detail=bookCards.indexOf(17);render();assert.equal(detail,16);shot('杯状细胞');clickAt(1433,775);
 showBook('levels');tab=1;detail=bookEnemies().indexOf('pap');render();assert.equal(detail,19);shot('病灶图鉴');clickAt(1420,774);
 clickAt(1210,552);assert.equal(larynx.n,9);shot('选卡');
 init(6);script=[[90,0,'p']];spawn(2,'plug');const plug=foes[0];sim(.9);
 assert(fieldHit(plug));const before=plug.hp;const sweeper=units.find(u=>u.i===18);
 place(xs[1],ys[2]);assert.equal(plug.hp,before-30);assert(sweeper.charge>time);
 const charge=sweeper.charge;place(xs[1],ys[2]);assert.equal(sweeper.charge,charge);
 spawn(3,'pap',4);assert(narrowed());sim(.6);assert(!narrowed());
 init(9);script=[[90,0,'p']];spawn(4,'pap',4);spawn(2,'plug');spawn(3,'special');spawn(0,'g');spawn(1,'p');spawn(5,'f');
 units.push(newUnit(18,2,3));sim(.95);place(xs[1],ys[2]);sim(.22);shot('双路强扫');
 for(let r=0;r<6;r++){place(xs[7],ys[r]);assert.equal(chosen,r)}
 phase='done';victory();shot('结算');proceed();assert.equal(page,'guide');guideStart();assert.equal(page,'echo');voiceMenu();
 go('home');assert(!larynx&&ys.length===5&&waves[3]===voiceBase[0]);
 function play(n,delay,mode,photo){
  init(n,mode);
  const can=i=>picks.includes(i)&&cd[i]<=time&&atp>=deck[i][1];
  function use(i,row,col,x=xs[col]){
   if(!can(i)||i!==2&&i!==12&&units.some(u=>u.row===row&&u.col===col))return false;
   sel=i;place(x,ys[row]);const ok=sel===-1;sel=-1;return ok
  }
  const center=r=>Math.min(ys.length-2,Math.max(1,r));
  let actions = 0;
  function act(){
   for(const f of foes.filter(f=>f.k==='t'&&f.hp>f.res)){
    if(units.some(u=>u.i===8&&Math.abs(u.row-f.row)<=1&&u.col===f.col))continue;
    if(use(8,center(f.row),f.col)||use(12,f.row,f.col))return
   }
   const saveT=n>=8&&units.filter(u=>u.i===8).length<2;
   if(saveT&&use(8,4,4))return;
   const live=foes.filter(f=>f.k!=='t'&&f.hp>f.res).sort((a,b)=>a.x-b.x);
   for(const f of live){
    const u=units.find(u=>u.i===18&&u.row===f.row&&u.charge<=time&&f.x>=xs[u.col]);
    if(u&&(fieldHit(f)||f.x<800||live.filter(v=>v.row===f.row).length>1)){place(xs[u.col],ys[u.row]);return}
    if(!saveT&&f.x<700&&use(2,f.row,0,f.x))return
   }
   const coin=coins.find(v=>!v.fly);if(coin){place(coin.x,coin.y);return}
   for(const f of live){
    const u=units.find(u=>u.i===1&&u.row===f.row&&u.charge<=time&&f.x>xs[u.col]);
    if(u){place(xs[u.col],ys[u.row]);return}
   }
   if(saveT)return;
   for(const f of live){
    if(f.x<940&&use(2,f.row,1,f.x))return;
    if(units.some(u=>u.row===f.row&&[1,16,18].includes(u.i)))continue;
    if(use(18,f.row,1)||use(16,f.row,3)||use(1,f.row,1))return;
    if(!units.some(u=>u.i===9&&Math.abs(f.row-u.row)<=1)&&use(9,center(f.row),3))return;
    if(use(2,f.row,0,f.x))return
   }
   if(atp>=100&&can(17))for(const r of [1,ys.length-2])if(use(17,r,2))return;
   actions--
  }
  while(phase==='play'&&time<220){
   sim(delay);
   if(phase!=='play')break;
   if(photo&&wave===2&&clock>=6&&clock<6+delay)shot('实战'+n);
   actions++;act()
  }
  assert(time<220);
  return [phase==='done',Math.round(time),docs.filter(d=>d.state==='ready').length,loss,actions]
 }
 if(capture){
  const frames=[];
  for(let tick=0;tick<42;tick++){
   const t=tick*.08;
   c.save();c.beginPath();c.rect(0,0,960,310);c.clip();
   bg('m4');shade(.23);
   for(const [j,k] of [17,18,'plug','pap'].entries()){
    const x=126+j*236;
    panel(c,x-110,12,220,284,26,'#123b4dec',j>1?'#ffb394':'#65e2c4',4);
    airArt(k,x,133,209,t,(t+j*.4)%1.68);
    line(j<2?deck[k][0]:threats[k][0],x,256,29,202,'#fff5ca')
   }
   c.restore();const g=elCanvas(960,310);g.drawImage(c.canvas,0,0);frames.push(buf(g))
  }
  await clip(frames,'第四章-角色动作.gif')
 }
 for(const n of [1,3]){
  cleared=29+n;localStorage.setItem('epiwatch.campaign',String(cleared));init(n);phase='done';victory();assert.equal(award,n===1?17:18);render();clickAt(823,381);sim(.8);render();
  clickAt(1055,809);assert.equal(larynx.n,n+1);assert.equal(ys.length,5)
 }
 const data=[];
 for(const d of voicePlan){
  if(slow&&d.n<7)continue;
  assert(d.rounds.every(([,es])=>es.every(([t,r])=>r>=0&&r<d.lanes&&t>0)));
  assert.equal(d.rounds.at(-1)[1][0][2],'f');
  for(const [delay,mode] of slow?[[2.2,'normal']]:[[.8,'normal'],[1.4,'normal'],[2.2,'normal'],[.8,'legacy']]){
   const samples=[];
   for(let j=0;j<runs;j++){
    reseed(194+7919*j);samples.push(play(d.n,delay,mode,capture&&!j&&delay===.8&&mode==='normal'&&[4,9].includes(d.n)))
   }
   const wins=samples.filter(a=>a[0]);
   const mean=k=>wins.length?(wins.reduce((v,s)=>v+s[k],0)/wins.length).toFixed(1):'-';
   const row=[d.n,delay,mode,wins.length,runs,mean(1),mean(2),samples.find(a=>!a[0])?.[3]||''];data.push(row);console.log(row.join(' '))
  }
 }
 if(!slow&&runs>=20){
  write('第四章模拟.json',JSON.stringify(data,null,2));
  const lines=['# 第四章 · 声门节拍','','[进入试验场](index.html#voice) · [双路强扫](第四章-双路强扫.png) · [选关](第四章-选关.png)','','每关三个波次。时间为各波开场后的秒数。清场后补 25 ATP 并留 5 秒补阵。开战 6 秒后开始掉落 ATP，之后每 8 秒掉一枚。线粒体每 9 秒生产一枚。每枚 25 ATP。发声与吸气各占 4 秒，换波重置。','','首波固定，后两波小病毒浮动 0.55 秒，每波最多一组三颗团有 42% 概率拆成两枚相隔 2.25 秒的小病毒。红条固定第 5 列。'];
  for(const d of voicePlan){
   lines.push('','## 4-'+d.n+' '+d.name,'',d.lanes+' 路，初始 '+d.atp+' ATP。'+d.tip,'','推荐卡　'+d.ids.map(i=>deck[i][0]).join('、'),'','建议站位　'+d.spots.map(([id,x,y])=>deck[id][0]+' '+(y+1)+' 路 '+(x+1)+' 列').join('，'),'');
   for(const [title,events] of d.rounds)lines.push('- **'+title+'**　'+events.map(([s,r,k])=>s+' 秒 '+(r+1)+' 路 '+(k==='special'?'冲刺':shortNames[k])).join(' / '))
  }
  lines.push('','## 自动推演','','每组 '+runs+' 局，30 帧每秒，每次决策可收一枚 ATP、部署一次或使用一个技能。旧卡对照改用屏障和中性粒细胞等。各组用相同随机种子，仅胜局统计平均秒数及剩余医生。脚本的选路、资源排序和反应速度会影响结果，不代表真人胜率。','','|关|间隔秒|阵容|通过|秒数|剩余医生|一次失守原因|','|---|---|---|---|---|---|---|');
  for(const [n,g,m,w,j,t,b,loss] of data)lines.push('|4-'+[n,g,m==='legacy'?'旧卡':'推荐',w+'/'+j,t,b,loss].join('|')+'|');
  write('第四章布局与模拟.md',lines.join('\\n')+'\\n')
 }
})`,scope)
