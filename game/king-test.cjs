const {vm,source,scope}=require('./test.cjs');
vm.runInNewContext(source+`
ready.then(()=>{
 for(const k in imgs)imgs[k]=imgs[k].im;
 function shot(name){render();if(capture)save(c,'../../5-10-'+name)}
 function step(t){for(let i=0;i<Math.ceil(t*30);i++)tick(1/30)}
 zoneMenu();shot('选关');clickAt(367,843);assert.equal(bookEnemies()[detail],'king');shot('图鉴');clickAt(1435,770);clickAt(943,842);assert.equal(page,'king');
 const tap=(x,y)=>{render();clickAt(x,y)};
 for(let n=0;n<8;n++){
  if(n===5){
   const mark=king.mark;zoneMenu();openKing();assert.equal(king.mark,mark);assert.equal(king.n,5);assert(units.some(u=>u.i===16))
  }
  assert.equal(king.mode,'story');assert.equal(king.n,n);
  step(1);shot('分镜'+n);
  tap(1333,828);step(.7);
  if(!n)for(const [i,col,row] of openings[4][0])tap(xs[col],ys[row]);
  shot('布阵'+n);
  tap(1565,60);assert.equal(phase,'play');
  tap(1565,60);assert(paused);tap(922,536);assert(!paused);
  let once=false;
  for(let j=0;j<100&&phase!=='lost'&&king.mode!=='hit';j++){
   if(king.mode==='counter'){
    step(.7);shot('反击'+n);
    const r=king.route;
    if(!n){tap(334,481);tap(708+330*r,475);step(1.5)}
    if(n===1)tap(838,ys[r?3:1]);
    if(n===2)tap(1087,601-244*r);
    if(n===3){tap(375+319*king.pocket,477);shot('伙伴');tap(xs[5],ys[2])}
    if(n===4){while(Math.abs(kingBeatX()-836)>95)step(.05);tap(777,672)}
    if(n===5){tap(429,383);tap(xs[king.mark?5:3],792)}
    if(n===6){tap(449,453);tap(449,453);tap(975,453)}
    if(n===7){tap(810,361);step(.7);shot('合并');tap(843,437);tap(697,678)}
    assert(king.solved);continue
   }
   if(phase==='done'){step(.1);continue}
   if(!once&&clock>8){shot('战场'+n);once=true}
   const v=coins.find(v=>!v.fly),target=foes.find(f=>f.k==='t'&&f.res<f.hp);
   const deploy=(id,col,r)=>{sel=id;place(xs[col],ys[r])};
   if(target&&cd[12]<=time&&atp>=50)deploy(12,target.col,target.row);
   else if(v)place(v.x,v.y);
   else if(atp>=50&&cd[19]<=time&&!units.some(u=>u.i===19&&u.row===1))deploy(19,1,1);
   else if(atp>=50&&cd[9]<=time&&!units.some(u=>u.i===9&&u.row===3))deploy(9,3,3);
   else if(atp>=75&&cd[1]<=time){
    const row=[0,4,1,3].find(r=>!units.some(u=>u.i===1&&u.row===r));
    if(row!==undefined)deploy(1,0+(row!==0?0:1),row)
   }
   step(.73)
  }
  console.log(n,phase,loss,king.mode,units.length,clock,atp);
  assert.equal(king.mode,'hit');step(1.5)
 }
 assert.equal(king.mode,'win');shot('胜利');tap(392,791);assert.equal(page,'home');assert.equal(cervix,null)
}).catch(e=>{console.error(e);throw e})
`,scope)
