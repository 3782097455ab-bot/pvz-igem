const {vm,source,scope}=require('./test.cjs');
scope.document.createElement=()=>require('@napi-rs/canvas').createCanvas(1,1);
vm.runInNewContext(source+`
ready.then(()=>{
 for(const k in imgs)imgs[k]=imgs[k].im;
 const leaks=new Set(),orig=c.fillText.bind(c);
 c.fillText=(s,...v)=>{if(english&&/[一-鿿]/.test(s)&&s!=='简体中文')leaks.add(s);return orig(s,...v)};
 const check=(where)=>{try{render()}catch(e){console.log(where,page);throw e}};
 for(const lang of [true,false]){
  delete localStorage['epiwatch.campaign'];english=lang;freePlay=false;cleared=0;go('home');check(0);settings=true;check(0);settings=false;
  go('rules');for(spread=0;spread<3;spread++)check(spread);
  showBook('home');
  for(tab=0;tab<3;tab++){
   for(const [j,id] of [bookCards,bookEnemies(),[0,1,2,3,4]][tab].entries()){
    detail=j;check(id);
    if(tab!==2&&typeof openBio!=='undefined'){openBio(id);check(id);go('book')}
   }
  }
  for(const mode of [true,false]){
   freePlay=mode;
   for(let i=1;i<=50;i++){
    selectChapter(Math.ceil(i/10));check(i);
    if(!mode){assert.equal(cleared,i-1);assert(canEnter(i));assert(!canEnter(i+1))}
    enterLevel(i);check(i);
    if(i===1){clickAt(919,477);clickAt(225,520);clickAt(708,484);lessonTick(3);render();assert.equal(lesson.step,4);clickAt(1350,810);animTime+=1;check(i)}
    if(i%10===0){
     assert.equal(page,'guide');for(spread=0;spread<guidePages[guideNo-1].length;spread++)check(i);
     guideStart();tick(.05);check(i);
     if(i===40)echo.state='run';
     if(i===50)kingMode('field');
     for(let j=0;j<100;j++)tick(.05);check(i);
     recordClear(i);
    }else{
     assert.equal(page,'pick','stage '+i);assert.equal(currentNumber(),i);
     if(mode)assert.equal(availableRoster().filter(usable).length,20);
     pickPage=1;check(i);preset(0);check(i);assert(picks.every(usable),'locked recommendation '+i+' '+picks.filter(j=>!usable(j)));
     confirmDeck();assert.equal(page,'battle',i+' '+pickNote);check(i);
     start();for(let j=0;j<100;j++)tick(.05);check(i);paused=true;check(i);paused=false;
     victory();check(i);awaitCard=false;check(i);proceed();check(i)
    }
    if(mode)assert.equal(cleared,0)
   }
   if(!mode)assert.equal(cleared,50)
  }
 }
 console.log('Campaign and Free Play OK in both languages. Untranslated', [...leaks]);assert.equal(leaks.size,0)
}).catch(e=>{console.error(e);fail()})`,{...scope,fail:()=>process.exitCode=1})
