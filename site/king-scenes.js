'use strict';
function kingStory(){
 const n=king.n,a=kingActs[n],t=animTime,slide=1-Math.pow(1-clamp(king.elapsed/.48),3);
 bg(grounds[a.site]);shade(.84);
 c.save();c.translate(-60*(1-slide),0);
 panel(c,54,42,532,856,42,grad(40,860,'#134a5d','#09273f'),'#7dccbf',3);
 for(let j=0;j<8;j++)ring(c,320,437,80+j*40,'#8ffff414',1);
 line(['手指皮肤','颈部淋巴结','腭扁桃体','喉部','宫颈转化区'][a.site],320,106,34,433,'#fff0b2');
 kingBody(320,157,a.site,t);
 line('部位示意   /   '+(a.site===4?(n?'回到第一幕':'初次检查'):'独立情境'),320,856,23,443,'#a0dddb');
 c.restore();
 c.save();c.translate(34*(1-slide),0);
 line('5-10     无声的最后一格     /     第 '+(n+1)+' 幕',660,93,27,551,'#95eddd','left');
 line(a.name,656,182,65,585,'#ffdf8c','left');
 kingArt(1430,169,263,t,8-n);
 for(let j=0;j<8;j++)panel(c,660+j*68,248,58,8,4,j<n?'#5dcfc5':j===n?'#ffca68':'#4c6a7a','',0);
 panel(c,645,302,940,172,31,grad(300,178,'#fff9e9','#ffe7be'),'#fece8d',3);
 line(a.visit,691,347,25,775,'#a4542f','left');
 line('“'+a.quote+'”',686,411,35,848,'#522c29','left');
 panel(c,645,505,940,182,28,'#0b3548ed','#45868c',3);
 pic(c,'doctor',725,596,142,142,0,0);
 line('FBH 小医生',805,550,24,651,'#83f6da','left');
 para(a.doctor,805,601,25,745,'#f0fbfc',1.4);
 line(a.tip,655,746,26,932,'#ffefb2','left');
 if(king.mode==='story'){
  button(650,804,212,69,'第五章选关',zoneMenu,'navy',24);
  if(n>0)button(878,804,227,69,'从第一幕开始',()=>{
   kingMode('restart')
  },'cream',23);
  else button(878,804,227,69,'首领图鉴',()=>kingBook('king'),'cream',23);
  button(1162,799,415,77,'进入战场',()=>kingMode('fade'),'gold',32)
 }
 c.restore()
}
function kingEnd(){
 bg('m5');shade(.79);
 plate(174,65,1324,811);
 title('无声的最后一格',836,157,60);
 line('5-10   /   八幕完成',836,228,25,600,'#93e9dc');
 kingReport(371,269,0);kingReport(884,269,1);
 line('“我最近挺好的，没觉得哪儿不舒服。”',836,495,34,1100,'#fff3ce');
 line('多数 HPV 感染会自行消退。高危型 HPV 持续感染可能引起癌前病变，',836,570,27,1150,'#e8fffa');
 line('即使没有明显不适，也要重视检查结果，按医生建议随访。',836,616,27,1150,'#e8fffa');
 line('接种 HPV 疫苗有助于预防相关感染。适龄人群仍需按建议进行宫颈筛查。',836,685,24,1150,'#ffdb96');
 button(362,748,287,74,'返回主菜单',()=>go('home'),'cream',27);
 button(692,748,287,74,'首领图鉴',()=>kingBook('king'),'teal',27);
 button(1024,748,287,74,'再玩一次',openKing,'gold',27)
}
function kingReport(x,y,later){
 panel(c,x,y,418,161,22,'#fff5d7','#d59b4d',4);
 line(later?'后来复查':'初次检查',x+30,y+41,24,270,'#804227','left');
 line(later?'再次检出同型高危 HPV':'检出高危型 HPV',x+30,y+107,24,295,'#214153','left');
 const j=x+351,k=y+75;
 for(let a=0;a<6;a++){
  const z=a*TAU/6;
  oval(c,j+28*Math.cos(z),k+28*Math.sin(z),14,14,'#fac6b3')
 }
 oval(c,j,k,15,15,later?'#b63276':'#dd6d81');ring(c,j,k,24,'#ef9e2c',4)
}
function kingCounter(){
 const n=king.n,s=king.step,t=king.elapsed,hot=king.route;
 shade(.66);
 kingArt(1451,433,296,animTime,8-n);
 line('HPV 大魔王',1451,625,30,292,'#ffe696');
 line('第 '+(n+1)+' / 8 幕',1451,676,23,276,'#b7ebec');
 const hint=[
  s?'点有红条的格子，留下金圈':'点朗格汉斯细胞，看看哪一格需要留意',
  '沿着红色裂口划一下，也可以直接点它',
  '从左边的金圈往回看，点这条线右端的信使',
  '点开隐窝，找到藏起来的中性粒细胞',
  '光点进入金色区域时，按空格或点下方按钮',
  s?'点金圈，请记忆 T 细胞追击':'点第一次的报告，找回金圈的位置',
  s?'点右边的细胞团，阻止它继续扩展':'点紫锁两次，解除限制',
  ['点复查报告，把两份记录叠起来','点重合的金圈，给目标做标记','点记忆 T 细胞，发起最后一次追击'][s]
 ][n];
 panel(c,172,58,1315,116,34,'#0b3349','#74dacc',3);
 line(kingActs[n].name+'    /    战场已暂停',830,90,23,1150,'#9ee8d5');
 line(hint,830,137,32,1195,'#fff1c2');
 const spot=(x,y,r,fn)=>{
  ring(c,x,y,r,'#ffdc76',5);ring(c,x,y,r+9+5*Math.sin(animTime*4),'#fff4b48a',3);
  zone(x-r-16,y-r-16,r*2+32,r*2+32,fn)
 };
 const onStep=()=>{king.step++;king.hint=''};
 const choose=(correct,msg)=>()=>correct?kingSolve():kingMiss(msg);
 if(n===0){
  zoneArt(19,334,481,196,animTime,t);
  if(!s)spot(334,481,109,onStep);
  for(let j=0;j<2;j++){
   const x=708+330*j;
   panel(c,x-134,351,268,247,28,'#ffdec4','#f4b773',4);
   pic(c,'tile',x,475,234,159);
   if(s){
    panel(c,x-100,373,200,15,7,j===hot?'#f13358':'#5fbdaa','',0);
    line(j===hot?'需要留意':'正常变化',x,567,23,233,'#673126');
    zone(x-134,351,268,247,()=>{
     if(j!==hot)return kingMiss('看上面的红条。正常的组织变化不用处理。');
     king.mark=j;kingMode('mark')
    })
   }
  }
 }else if(n===1){
  for(let j=0;j<2;j++){
   const y=ys[j?3:1],d='M-232 -7 L-146 12 -121 -22 -51 9 15 -18 77 5 165 -27 236 -2';
   c.save();c.translate(838,y);c.lineJoin='round';c.lineCap='round';
   royalPath(d,null,j===hot?'#ed3756':'#468797',33);royalPath(d,null,j===hot?'#ffdeb0':'#9cdcd6',11);c.restore();
   if(j===hot)foePic('flakes',530,y,139);
   zone(577,y-69,532,138,choose(j===hot,'再看看。带屑颗粒正从红色裂口钻出来。'))
  }
 }else if(n===2){
  for(let j=0;j<2;j++){
   const y=357+j*244,y2=958-y,d='M355 '+y+' C650 '+y+' 704 '+y2+' 1060 '+y2;
   royalPath(d,null,'#102c40',31);royalPath(d,null,j?'#6fe8dc':'#ffd98c',15);
   oval(c,350,y,52,52,'#13465a');ring(c,350,y,51,j===hot?'#ffdf65':'#70b4bd',j===hot?12:4);
   if(j===hot)ring(c,350,y,67+5*Math.sin(animTime*5),'#fff2a3',4);
   nodeArt('relay',1087,y2,145,animTime,'idle');
   zone(990,y2-91,192,182,choose(j===hot,'两条线交叉了。顺着亮圈这边的线再看一遍。'))
  }
 }else if(n===3){
  for(let j=0;j<3;j++){
   const x=375+319*j;
   panel(c,x-116,351,232,250,49,grad(350,244,'#fdab95','#a5557d'),'#ffdcaa',5);
   if(s&(1<<j))foePic('p',x,477,155);
   else{
    for(let l=0;l<3;l++)oval(c,x,473,93-l*23,82-l*19,['#c55978','#763c72','#371c52'][l]);
    if(t>4&&j===king.pocket)cryptPortrait(16,x,475,74,animTime,10);
    line('？',x,484,48,93,'#fff3d8');
    zone(x-116,351,232,250,()=>{
     if(j===king.pocket){
      if(kingSpaces().length)kingMode('deploy');else kingSolve();
      return
     }
     king.step|=1<<j;spawn(1+j,'p');kingMiss('这里藏着小病毒！先找出伙伴，开战后再拦住它。')
    })
   }
  }
 }else if(n===4){
  for(let j=0;j<3;j++)royalPath('M'+(396-j*54)+' 338 q-90 142 0 270',null,'#54ddfc',16);
  for(let j=0;j<35;j++){
   const x=462+j*22,h=19+Math.abs(Math.sin(j*.35+t*3))*75;
   panel(c,x,470-h,12,h*2,6,Math.abs(x-836)<110?'#ffd373':'#599cae','',0)
  }
  panel(c,726,351,220,240,24,'#ffd45240','#ffd680',5);
  oval(c,kingBeatX(),470,24,24,'#fffbd2');ring(c,kingBeatX(),470,25,'#b77533',5);
  button(652,649,365,80,'释放声波',kingBeat,'gold',29)
 }else if(n===5){
  kingReport(302,337,0);
  if(!s)zone(302,337,418,161,onStep);
  else{
   zoneArt(20,537,648,157,animTime,t);
   const x=xs[king.mark?5:3],y=ys[4];
   royalPath('M686 470 Q'+x+' 469 '+x+' 792',null,'#ffdc86',5);pic(c,'tile',x,y,176,116);spot(x,y,74,kingSolve)
  }
 }else if(n===6){
  zoneArt('persist',449,453,219,animTime,t);zoneArt('cluster',975,453,210,animTime,t);
  if(!s){
   ring(c,449,423,48,'#f2c0ff',19);panel(c,377,426,144,98,18,'#8441b9','#ffdeff',4);
   line(king.unlock?'1':'2',449,475,39,70,'#fff8ce');
   zone(339,340,220,226,()=>king.unlock?onStep():king.unlock=true)
  }else spot(975,453,113,kingSolve);
  line('E6  ·  紫锁',449,625,30,327,'#ffe7b6');line('E7  ·  扩展',975,625,30,327,'#ffe7b6');
  line('高危型 HPV 的 E6、E7 蛋白会干扰细胞的调控机制。这里用两招来表现。',735,710,23,1130,'#e3fffd')
 }else{
  const l=clamp((t-king.overlayAt)*2);
  kingReport(254+218*l,334+9*l,0);kingReport(770-278*l,334+28*l,1);
  if(!s)zone(770,334,418,161,()=>{king.overlayAt=t;onStep()});
  else if(s===1&&l>=1)spot(843,437,45,onStep);
  if(s===2){
   zoneArt(20,697,678,164,animTime,t);spot(697,678,86,kingSolve);
   ring(c,843,437,45,'#ffcb42',6)
  }
 }
 if(king.hint)line(king.hint,810,790,28,1260,'#ffe297');
 button(57,841,231,64,'第五章选关',zoneMenu,'navy',22)
}
