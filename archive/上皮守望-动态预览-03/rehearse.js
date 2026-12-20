'use strict';
const $=s=>document.querySelector(s),PI=Math.PI,TAU=PI*2,clamp=x=>Math.min(1,Math.max(0,x)),imgs={},c=$('#stage').getContext('2d');
const X=[202,398,594,780,970,1160,1350,1550],Y=[254,389,522,656,792];
const unit={0:'antibody',1:'u1',6:'u6',7:'ifn'},label={0:'中和抗体',1:'效应 T',6:'巨噬细胞',7:'干扰素'},cost={0:25,1:50,6:25,7:25};
const kind={p:'游离颗粒',t:'感染细胞',u:'基底来源'},slot='epiwatch.rehearsal.v1';
let li=5,wi=1,ok=false;
function persist(){
 try{
  const value=JSON.stringify({level:li,wave:wi});
  localStorage.setItem(slot,value);
  if(localStorage.getItem(slot)!==value)throw Error();
  $('#status').textContent='已在此浏览器记住排演位置。';
 }catch{$('#status').textContent='浏览器存储不可用，当前可以继续排演。'}
}
function restore(){
 try{const data=JSON.parse(localStorage.getItem(slot));if(data&&Number.isInteger(data.level)&&Number.isInteger(data.wave)&&chapter[data.level]?.waves[data.wave]){li=data.level;wi=data.wave}}catch{}
}
function btn(parent,title,on,fn){const b=document.createElement('button');b.textContent=title;b.className=on?'active':'';b.onclick=fn;$(parent).append(b);return b}
function select(i,j=0){
 li=i;wi=j;persist();const s=chapter[li],w=s.waves[wi];
 $('#levels').textContent='';$('#waves').textContent='';
 chapter.forEach((l,k)=>btn('#levels',l.id+({5:' 传送带',7:' 残局'}[k]||''),k===li,()=>select(k)));
 btn('#levels','1-10 预留',false,()=>{}).disabled=true;
 s.waves.forEach((v,k)=>btn('#waves','第 '+(k+1)+' 波　'+v.time+' 秒',k===wi,()=>select(li,k)));
 $('#title').textContent=s.id+'　'+s.name+'  /  '+s.mode;
 $('#events').textContent=w.events.map(e=>e.lane+' 路 · '+kind[e.kind]).join('　　 ');
 $('#explain').textContent=s.setup;$('#play').textContent=s.play;
 const next=chapter[li+1]?.unlock[0];
 $('#end').textContent=li===8?'首章试玩到此为止。1-10 留给主策。':next!==undefined?'拟于本关胜利后获得「'+label[next]+'」，下关首次使用。':'本关不发新卡，胜利后直接结算。';
 $('#next').textContent=wi<s.waves.length-1?'下一波 →':li<8?'下一关 →':'回到第一关';
 renderBoard()
}
function icon(id,x,y,w){
 const strip=id===1||id===6;
 pic(c,unit[id],x,y,w,id===7?w*.71:w,0,strip?0:-1)
}
function renderBoard(){
 const s=chapter[li],w=s.waves[wi],last=wi===s.waves.length-1;
 c.drawImage(imgs.bg,0,0,1672,941);
 panel(c,-8,-8,1688,154,18,'#103749');
 txt(c,'手指表皮  '+s.id,158,44,33,'#fff4d0');
 txt(c,s.belt?'按顺序供卡':'开局 '+s.atp+' ATP',158,99,28,'#89ebcb');
 const ids=s.belt||s.suggested;
 const step=s.belt?78:147;
 ids.forEach((id,i)=>{
  const x=346+i*step;
  panel(c,x-34,17,step-6,108,13,i<2&&s.belt?'#ffe08e':'#fff3d6');
  const cx=x-37+step/2;icon(id,cx,52,s.belt?68:90);
  txt(c,s.belt?String(i+1):label[id]+' '+cost[id],cx,103,s.belt?21:20)
 });
 if(!s.belt)txt(c,s.preplaced?'仅余 1 个常驻名额':s.mode,1134,76,29,'#fdde88');
 if(last){c.save();c.translate(1437,97);c.scale(.528,.528);flagSprite(c,2,0,0,0);c.restore()}
 txt(c,last?'末波':(wi+1)+' / '+s.waves.length,1591,72,31,'#fff3c9');
 Y.forEach((y,i)=>{
  const live=li===0?i===2:li<3?i>=1&&i<=3:true;
  if(!live)panel(c,0,y-67,1672,134,0,'#10263999','',0);
  else pic(c,'shield',52,y,56,64);
 });
 for(const e of w.events){
  const x=X[e.col-1],y=Y[e.lane-1];
  if(e.kind==='p'){pic(c,'vstrip',x,y,143,143,0,0);continue}
  pic(c,'tile',x,y,198,140);
  if(e.kind==='u')pic(c,'basal',x,y,193,135);
  pic(c,'marker',x,y-45,92,20);
 }
 if(s.preplaced)for(const row of [1,2,3]){
  const target=w.events.some(e=>e.lane===row+1&&e.col===5);
  icon(row===2?6:1,X[4],Y[row]+(target?13:0),target?109:151)
 }
 panel(c,390,871,894,55,26,'#103649e8','#fbeccd',2);
 txt(c,s.belt?'供卡顺序预览　·　不消耗 ATP':s.preplaced?'预置阵容　·　第 2、4 路效应 T　第 3 路巨噬细胞':'只有游离颗粒移动　·　红杠与方框留在原位',837,900,26,'#ffedcd')
}
$('#next').onclick=()=>{if(!ok)return;wi+1<chapter[li].waves.length?select(li,wi+1):select((li+1)%9)};
Promise.all(['bg','u1','u6','ifn','antibody','vstrip','tile','marker','shield','basal','flag'].map(async k=>{
 const im=imgs[k]=new Image();im.src='assets/'+k+(['marker','shield','basal'].includes(k)?'.svg':'.png');await im.decode()
})).then(()=>{ok=true;restore();select(li,wi)}).catch(e=>{$('#status').textContent='加载失败，请保留素材目录。';console.error(e)});
