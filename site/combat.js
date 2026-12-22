'use strict';
const life={p:20,g:45,f:30,special:20,t:20};
const power={bolt:10,arc:20,manual:20,touch:20};
let hazards=[];
function updateHazards(dt){
 hazards=hazards.filter(h=>{
  const y=ys[h.row];
  if(time<h.at){
   const u=units.find(u=>u.i===9&&u.mute<=time&&Math.abs(u.row-h.row)<=1&&Math.abs(u.col-h.col)<=1);
   if(!u)return true;
   u.last=time;link(h.x,y,'胞葬完成');return false
  }
  const left=h.x-620*dt;
  const hit=units.filter(u=>u.row===h.row&&xs[u.col]<=h.x+50&&xs[u.col]>=left-50&&(!u.breakAt||u.breakAt>time)).sort((a,b)=>b.col-a.col)[0];
  if(hit){
   units.splice(units.indexOf(hit),1);
   if(carrier===hit){carrier=null;sel=-1}
   if(focus===hit)focus=null;
   effect(xs[hit.col],y,'pop',hit.i===7?'屏障拦截':'冲击命中','#ffb194');return false
  }
  h.x=left;return left>95
 })
}
// 0 为睁眼，1 为眨眼，2 只在命中后播放。
function virusPose(t,hurt=false){return hurt?2:t%2.7>2.54?1:0}
function packArt(x,y,w,n,t,hurt=false){
 const offsets = n===1?[[0,0]]:n===2?[[-.18,0],[.18,0]]:[[-.2,.08],[.2,.09],[0,-.2]];
 for(let j=n-1;j>=0;j--){
  const a=t+j*.48,thrust=Math.max(0,Math.cos((a-1.08)*TAU/2.4))**6;
  raw(c,13,x+w*(offsets[j][0]-.074*thrust),y+w*(offsets[j][1]+.029*Math.sin(5*a)),w*(n===1?1:.69),virusPose(a,hurt),.065*Math.sin(4*a)-.12*thrust)
 }
}
function dyingCell(x,y,w,t){
 c.save();c.translate(x,y);const s=w/150*(1+.037*Math.sin(t*5));c.scale(s,s);
 for(const [a,b,r] of [[0,0,48],[-40,15,15],[25,-37,13],[44,12,10],[-34,-34,8]]){
  oval(c,a,b,r,r,'#65234a');oval(c,a,b,r-4,r-4,'#ff8878');oval(c,a-2,b-3,(r-4)*.86,(r-4)*.82,'#ffad92')
 }
 oval(c,-5,-4,28,25,'#ab3573');oval(c,-9,-8,21,18,'#cd4a80');
 oval(c,-18,-16,8,4,'#ffe0c5');oval(c,14,30,7,4,'#fff2b0');
 c.lineWidth=4;c.strokeStyle='#661839';c.lineCap='round';
 for(const start of [-24,3]){c.beginPath();c.moveTo(start,-4);c.quadraticCurveTo(start+6,4,start+12,-4);c.stroke()}
 c.restore()
}
function hazardArt(){
 for(const h of hazards){
  const x=h.x,y=ys[h.row];
  if(time<h.at){
   if(h.bCell)nodeArt('apoptotic',x,y,124,time,'idle');else dyingCell(x,y,130,time);
   ring(c,x,y,54,'#9d3548',6);
   c.beginPath();c.arc(x,y,54,-PI/2,TAU*(h.at-time)/(h.duration||4)-PI/2);c.strokeStyle='#fff2ae';c.lineWidth=6;c.stroke();
   txt(c,'破膜 '+Math.ceil(h.at-time)+'s',x,y-51,22,'#fff9cc',6)
  }else{
   for(let j=2;j>=0;j--){c.beginPath();c.arc(x+55+j*27,y,60,2.18,4.10);c.strokeStyle=['#ffefb7','#fb7151','#b22c54'][j];c.lineWidth=14;c.stroke()}
  }
 }
}
