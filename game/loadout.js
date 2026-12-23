'use strict';
const capacity=[4,5,6,7,8];
let applied=[];
const roles=['生产 ATP','直射 / 手动抛射','对颗粒打 20','横向清感染格','感染格延时','清理单位和碎屑','局部减速','拦截一整群','纵向清感染格','近战 / 清碎屑','跨路转移','加快邻格攻击','点杀感染格'];
const hints=['它从第 5 列出发，沿途留下碎屑。巨噬细胞可以边打边清。','它专打本路最后方。辅助 T 可挡球，也可在投球前抛射。','它到第 4 列就换路。用抛射追过弯，或在岔口铺黏膜 IgA。','它踩中亮线就加速。先铺黏膜 IgA，等它闯进蓝色区域。','它在亮线处出现。驻留 T 守一列，干扰素能让 NK 更快再出战。'];
const order=[0,1,3,9,2,4,6,7,8,10,11,12];
let picks=[],cd=[],carrier=null,hover=-1,pickNote='',animTime=0;
function portrait(i,x,y,w,frame=0){
 if(i>=19)zoneArt(i,x,y,w,0);
 else if(i>=17)airArt(i,x,y,w,0);
 else if(i>=15)cryptPortrait(i,x,y,w,0);
 else if(buddies[i])badge(c,i,x,y,w);
 else if(i===5)pic(c,'engulf',x,y,w,w,0,frame);
 else raw(c,deck[i][2],x,y,w,frame)
}
function hand(){
 [...picks,5].forEach((i,j)=>{
  const step=stepWidth(),x=214+j*step,w=step-8,mid=x+w/2,rest=cd[i]-time;
  const [name]=deck[i],cost=cardPrice(i);
  panel(c,x,8,w,116,16,sel===i?'#ffdf80':i===5?'#a0f4cb':cost>atp?'#cbc7c0':'#fff3d7',sel===i?'#f89909':'#082739',4);
  portrait(i,mid-w*.18,49,87);if(rest<=0)line(name,mid,102,21,w-8,'#3b1925');
  if(rest<=0&&i!==5){pic(c,'atp',mid+w*.26,31,30);txt(c,''+cost,mid+w*.26,65,22)}
  else if(i===5)txt(c,'免费',mid+w*.23,50,20,'#13564a');
  if(rest>0){
   panel(c,x,8,w,116,16,'#112c3abc','',0);
   txt(c,Math.ceil(rest)+'s',mid+w*.18,46,30,'#fff5cc');line(name,mid,92,21,w-8,'#fff7e7');
   panel(c,x+9,111,(w-18)*clamp(1-rest/applied[i]),6,3,'#63f9d5','',0)
  }
 })
}
