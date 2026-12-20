'use strict';
// Four full PNG portraits. All timing is in seconds, independent of display frame rate.
const buddies={2:'goldy',4:'pulse',6:'twiny',7:'dome'};
function badge(g,i,x,y,w,angle=0){
 const ratio=({2:.88,4:1,6:.94,7:.98})[i];
 pic(g,buddies[i],x,y,w*ratio,w*ratio,angle)
}
const ease=u=>{const p=clamp(u);return p*p*(3-2*p)};
function glint(g,x,y,size){
 if(size<=0)return;
 g.save();g.translate(x,y);g.fillStyle='#fffce0';g.beginPath();
 for(let j=0;j<8;j++){
  const r=size*(j%2?.26:1),a=j*PI/4;
  g.lineTo(r*Math.cos(a),r*Math.sin(a)*1.27)
 }
 g.closePath();g.fill();g.restore()
}
function tinyArc(g,x,y,r,start,end,color,thick=4){
 g.strokeStyle=color;g.lineWidth=thick;g.lineCap='round';g.beginPath();g.arc(x,y,r,start,end);g.stroke()
}
function fieldArt(g,i,x,y,w,t,mode='gallery',life=0){
 const cycle=(t%3.6)/3.6,angle=cycle*TAU;
 const bob=Math.sin(angle*2),cast=ease((cycle-.20)/.17)*(1-ease((cycle-.55)/.26));
 const demo=mode==='gallery';
 g.save();g.translate(x,y);g.scale(w/250,w/250);
 if(demo)oval(g,0,i===4?80:i===7?83:102,75+4*bob,9,'#42264040');
 if(i===2){
  // Lock onto one free particle, then release with a short trail.
  const dx=-59+98*cast,dy=-4+9*bob-17*cast;
  if(demo){
   const q=ease((cycle-.02)/.13)*(1-ease((cycle-.48)/.13));
   g.save();g.globalAlpha=q;
   raw(g,13,160-35*cast,dy+1,103,cast>.95?2:0);g.restore();
   for(let j=0;j<3;j++)oval(g,dx-104-j*14,dy-30+j*29,cast*(20-j*4),3,'#fff5ac')
  }
  badge(g,i,demo?dx:0,dy,218,.15*bob+1.31*cast);
  if(demo&&cycle>=.37&&cycle<.57)burst(g,116,dy,(cycle-.37)/.2,'#fff27c',13,63)
 }else if(i===4){
  // Signal arcs travel beyond the two fixed emitter lobes.
  const dy=7*bob;
  for(let j=0;j<3;j++){
   const p=(cycle*2+j/3)%1;g.save();g.globalAlpha=Math.sin(PI*p)*.86;
   for(const a of [0,PI])tinyArc(g,0,dy,109+p*(demo?99:58),a-.46,a+.46,j%2?'#e6fffe':'#00edec',7-3*p);
   g.restore()
  }
  badge(g,i,0,dy,241);glint(g,-21,-41+dy,6+5*bob)
 }else if(i===6){
  // Draw a net behind the two linked Y shapes.
  const stretch=demo?cast:.75;
  for(const side of [-1,1]){
   const edge=side*(104+stretch*81);
   g.save();g.globalAlpha=stretch;g.strokeStyle='#d8ffff';g.lineWidth=3.6;
   for(let j=-1;j<=1;j++){
    g.beginPath();g.moveTo(side*47,j*26);g.quadraticCurveTo(side*112,j*71+10*bob,edge,j*57);g.stroke();
    oval(g,edge,j*57,6,6,'#31dfff')
   }
   for(const s of [.55,.8,1]){
    const xx=edge*s;
    g.beginPath();g.moveTo(xx,-56*s);g.quadraticCurveTo(xx-side*19,6*bob,xx,56*s);g.stroke()
   }
   if(demo)raw(g,13,edge+side*16,-8+5*bob,66,0);
   g.restore()
  }
  badge(g,i,0,6*bob,227,.065*Math.sin(angle));glint(g,0,77+6*bob,5+5*bob)
 }else{
  const impact=mode==='battle'?life>0?ease(life/.09)*(1-ease((life-.1)/.6)):0:ease((cycle-.28)/.12)*(1-ease((cycle-.4)/.18));
  const dx=-5*impact;
  if(demo){
   const q=ease((cycle-.07)/.32),bounce=ease((cycle-.39)/.27);
   g.save();g.globalAlpha=ease(cycle/.12)*(1-ease((cycle-.55)/.16));
   raw(g,13,194-66*q+77*bounce,-76+24*q-38*bounce,92,impact>.8?2:0);g.restore()
  }
  badge(g,i,dx,0,238);
  const a=PI*1.2+(.5-.5*Math.cos(angle))*.6;
  tinyArc(g,dx,32,111,a-.13,a+.13,'#dcffff',4);
  glint(g,dx+Math.cos(a)*111,32+Math.sin(a)*111,8+3*bob);
  if(impact>0){
   g.save();g.globalAlpha=impact;tinyArc(g,dx,32,117,4.19,6.15,'#faffff',9);
   glint(g,95,-40,impact*30);g.restore()
  }
  if(mode==='battle'&&life>2.6){
   g.save();g.globalAlpha=ease((life-2.6)/.24);
   g.strokeStyle='#126388';g.lineWidth=4;g.beginPath();g.moveTo(84,-41);g.lineTo(61,-32);g.lineTo(73,-18);g.lineTo(44,-11);g.stroke();g.restore()
  }
 }
 g.restore()
}

