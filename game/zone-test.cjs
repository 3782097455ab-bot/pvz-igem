const {vm,source,scope}=require('./test.cjs');
scope.slow=process.argv.includes('--slow');
scope.runs=Number(process.argv.find(a=>a.startsWith('--runs='))?.slice(7)||20);
vm.runInNewContext(source+`
ready.then(async()=>{
 for(const k in imgs)imgs[k]=imgs[k].im;
 const shot=name=>{render();if(capture)save(c,'第五章-'+name)};
 const sim=sec=>{for(let i=0;i<Math.round(sec*30);i++)tick(1/30)};
 cleared=48;zoneMenu();shot('选关');showBook('levels');detail=bookCards.indexOf(19);render();assert.equal(detail,18);shot('图鉴');
 clickAt(250,775);assert.equal(detail,0);sim(.6);render();clickAt(674,774);assert.equal(detail,12);sim(.6);render();
 clickAt(1430,765);clickAt(1244,551);assert.equal(cervix.n,9);shot('选卡');
 const held=picks.slice();clickAt(363,840);assert.equal(pickPage,1);shot('选卡翻页');
 assert.deepEqual(held,picks);clickAt(363,840);assert.equal(pickPage,0);
 if(capture){
  const frames=[];
  for(let tick=0;tick<42;tick++){
   const t=tick*.08;
   c.save();c.beginPath();c.rect(0,0,960,310);c.clip();
   bg('m5');shade(.23);
   for(const [j,k] of [19,20,'persist','cluster'].entries()){
    const x=126+j*236;
    panel(c,x-110,12,220,284,26,'#123b4dec',j>1?'#ffb394':'#65e2c4',4);
    zoneArt(k,x,133,209,t,(t+j*.4)%1.68);
    line(j<2?deck[k][0]:threats[k][0],x,256,29,202,'#fff5ca')
   }
   c.restore();const g=elCanvas(960,310);g.drawImage(c.canvas,0,0);frames.push(buf(g))
  }
  await clip(frames,'第五章-角色动作.gif')
 }
 function setup(n,mode){
  enterZone(n);preset(0);
  if(mode==='legacy'){
   picks=picks.map(i=>i===19?4:i===20?8:i)
  }
  confirmDeck();assert.equal(page,'battle');
  for(const [i,col,r] of cervix.spots){
   if(mode==='legacy'&&i===19)continue;
   const id=mode==='legacy'&&i===20?3:i;
   assert(usable(id)&&atp>=deck[id][1]);sel=id;place(xs[col],ys[r]);assert.equal(sel,-1)
  }
  start()
 }
 setup(8);script=[[50,1,'p']];spawn(0,'persist');spawn(4,'cluster');sim(.3);
 assert(foes.some(f=>f.mark));shot('标记');sim(1.1);assert(!foes.some(f=>f.kind==='persist'));
 sim(4.67);assert(foes.some(f=>f.kind==='t'&&f.row===3));
 for(const n of [1,3]){
  cleared=39+n;setup(n);phase='done';victory();assert.equal(award,n===1?19:20);render();clickAt(811,382);sim(.9);render();clickAt(1055,811);assert.equal(cervix.n,n+1)
 }
 go('home');assert(!cervix&&waves[4]===zoneBase[0]);
 function play(n,gap,mode,snap){
  setup(n,mode);
  function use(i,r,col,x=xs[col]){
   if(!picks.includes(i)||cd[i]>time||deck[i][1]>atp)return false;
   if(![2,12].includes(i)&&units.some(u=>u.row===r&&u.col===col))return false;
   sel=i;place(x,ys[r]);const ok=sel===-1;sel=-1;return ok
  }
  function act(){
   const fixed=foes.filter(f=>f.k==='t'&&f.hp>f.res).sort((a,b)=>a.deadline-b.deadline);
   for(const f of fixed){
    if(units.some(u=>u.i===3&&u.row===f.row&&Math.abs(f.col-u.col)<=1||u.i===8&&u.col===f.col&&Math.abs(f.row-u.row)<=1))continue;
    if(f.mark&&f.deadline-time>4&&picks.includes(20))continue;
    if(mode==='legacy'&&!f.boost&&f.deadline-time<8&&use(4,f.row,f.col))return;
    if(n>=5&&f.row>=3&&use(19,3,1))return;
    if(mode==='normal'&&n>=4&&f.deadline-time>5&&units.some(u=>u.i===19&&Math.abs(u.row-f.row)<=1))continue;
    if(use(3,f.row,4)||use(12,f.row,f.col)||use(8,Math.max(1,Math.min(3,f.row)),f.col))return
   }
   if(mode==='legacy'&&n>=3){
    // Save ATP for the next fixed target. Cover each row with an effector at column 5.
    const upcoming=script.slice(next).find(([,r,k])=>['special','persist','cluster'].includes(k)&&!units.some(u=>u.row===r&&u.i===3));
    if(upcoming&&use(3,upcoming[1],4))return
   }
   const moving=foes.filter(f=>f.k!=='t'&&f.hp>f.res).sort((a,b)=>a.x-b.x);
   for(const f of moving)if(f.x<550&&use(2,f.row,1,f.x))return;
   const coin=coins.find(v=>!v.fly);if(coin){place(coin.x,coin.y);return}
   if(n>=5&&use(19,3,1))return;
   for(const f of moving){
    const u=units.find(u=>u.i===1&&u.row===f.row&&u.charge<=time&&f.x>xs[u.col]);
    if(u){place(xs[u.col],ys[u.row]);return}
    if(f.x<1100&&use(2,f.row,1,f.x))return;
    if(!units.some(u=>u.i===9&&Math.abs(u.row-f.row)<=1)&&use(9,f.row,2))return;
    if(atp>=125&&use(1,f.row,0))return
   }
   if(n>=7&&atp>=100)use(20,3,4)
  }
  while(phase==='play'&&time<240){
   sim(gap);if(phase!=='play')break;
   if(snap&&wave===2&&clock>=6&&clock<6+gap)shot('实战'+n);
   act()
  }
  assert(time<240);return [phase==='done',time,docs.filter(d=>d.state==='ready').length,loss]
 }
 const rows=[];
 for(const d of zonePlan){
  if(slow&&d.n<7)continue;
  for(const [gap,mode] of slow?[[2.2,'normal']]:[[.8,'normal'],[1.4,'normal'],[2.2,'normal'],[.8,'legacy']]){
   const games=[];
   for(let i=0;i<runs;i++){
    reseed(194+7919*i);games.push(play(d.n,gap,mode,capture&&!i&&gap===.8&&mode==='normal'&&[4,9].includes(d.n)))
   }
   const wins=games.filter(g=>g[0]),mean=k=>wins.length?(wins.reduce((a,b)=>a+b[k],0)/wins.length).toFixed(1):'-';
   const row=[d.n,gap,mode,wins.length,runs,mean(1),mean(2),games.find(g=>!g[0])?.[3]||''];rows.push(row);console.log(row.join(' '))
  }
 }
 if(!slow&&runs>=20){
  write('第五章模拟.json',JSON.stringify(rows,null,2));
  const lines=['# 宫颈转化区 · 关卡记录','','[第五章试玩](index.html#zone)　[医学原型与分工](第五章与声浪.md)','','以下为每波的基础时间表。从第二波起，单颗出场时间前后浮动 0.55 秒，每波有 42% 的概率把一个三颗团换成相隔 2.25 秒的两颗小病毒。交界线在第 4、5、6 列移动，每 7 秒切换，红格留在原位。每波间隔 5 秒并补 25 ATP。第 6 秒开始掉落 25 ATP，以后每 8 秒一次，线粒体每 9 秒产一枚。'];
  for(const d of zonePlan){
   lines.push('','## 5-'+d.n+' '+d.name,'',d.atp+' ATP。'+d.tip,'','建议站位　'+d.spots.map(([i,col,r])=>deck[i][0]+' '+(r+1)+' 路第 '+(col+1)+' 列').join('，'),'');
   for(const [title,events] of d.rounds)lines.push('- **'+title+'**　'+events.map(([s,r,k])=>s+' 秒 '+(r+1)+' 路 '+(k==='special'?'交界红格':shortNames[k])).join(' / '))
  }
  lines.push('','## 自动推演','','每组 '+runs+' 个种子，脚本每次决策可部署一张卡、点一次技能或收一枚 ATP。旧卡对照用干扰素和驻留 T 替换新卡，改为效应 T 开局，把扫描位的经费留给第 5 列各路效应 T，并按预告提前部署。时长和剩余医生仅统计胜局。结果只代表脚本，不代表真人胜率。','','|关|间隔秒|阵容|通过|秒数|医生|首次失守原因|','|---|---|---|---|---|---|---|');
  for(const [n,g,m,w,j,t,b,loss] of rows)lines.push('|5-'+[n,g,m==='legacy'?'旧卡':'推荐',w+'/'+j,t,b,loss].join('|')+'|');
  write('第五章布局与模拟.md',lines.join('\\n')+'\\n')
 }
})`,scope)
