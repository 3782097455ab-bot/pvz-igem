'use strict';
// All artwork uses the same logical coordinates as the field and the atlas.
function royalPath(d,fill,stroke,w=2){
 const p=new Path2D(d);
 if(fill){c.fillStyle=fill;c.fill(p)}
 if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}
}
function royalLight(x,y,r,a,b){
 const g=c.createRadialGradient(x-r*.23,y-r*.32,0,x,y,r);
 g.addColorStop(0,a);g.addColorStop(1,b);return g
}
function royalPair(draw){
 for(const sign of [1,-1]){c.save();c.scale(sign,1);draw(sign);c.restore()}
}
function kingArt(x,y,size,t,life=8,raise=0,hurt=0){
 const ink='#351133',gold='#ffd767',p=royalPath,b=Math.sin(t*3.1);
 c.save();c.translate(x,y);c.scale(size/300,size/300);c.lineJoin='round';c.lineCap='round';
 oval(c,0,126,88+4*b,12,'#4113414f');
 c.translate(0,11+b*6);c.rotate(.034*Math.sin(2*t));
 // Mantle and articulated pauldrons
 royalPair(d=>{
  c.rotate(.04*Math.sin(t*4+d));
  p('M34 9 Q100 -12 108 48 Q110 85 138 97 Q112 113 92 97 L98 118 Q43 105 33 77Z',grad(5,104,'#9c378e','#30154c'),ink,6);
  p('M56 0 L122 -19 L103 27 L127 31 L81 69Z','#9e225d',ink,6);
  p('M66 -3 L125 -24 L102 25 L121 30',null,gold,7)
 });
 function facet(a,b,r,h){
  c.save();c.translate(a,b);c.rotate(h);
  c.beginPath();
  for(let i=0;i<6;i++){
   const z=i*TAU/6;c.lineTo(Math.cos(z)*r,Math.sin(z)*r)
  }
  c.closePath();c.fillStyle=royalLight(0,0,r,'#fb6eda','#7c176e');c.fill();c.strokeStyle=ink;c.lineWidth=4;c.stroke();
  oval(c,0,0,r*.51,r*.48,'#98287d');oval(c,-3,-6,r*.25,r*.11,'#ffb6ef');c.restore()
 }
 for(let j=0;j<12;j++){
  const a=j*TAU/12+t*.11;facet(80*Math.cos(a),16+79*Math.sin(a),24+Math.sin(j+t*3)*2,a)
 }
 oval(c,0,17,84,81,royalLight(0,17,88,'#ed63da','#561153'));ring(c,0,17,82,ink,5);
 p('M-74 -15 Q0 -57 74 -15 L64 42 Q0 77 -64 42Z',grad(-35,100,'#861b79','#32143f'),ink,4);
 royalPair(d=>{
  c.save();c.translate(0,3);c.scale(1,t%4.8>4.62?.14:1-.31*hurt);
  p('M8 20 Q38 4 62 -9 Q66 39 32 36 Q17 35 8 20Z','#fff9c5',ink,4);
  oval(c,33,19,9,15,'#f8374e');oval(c,31,19,4,11,ink);oval(c,35,13,4,4,'white');
  p('M6 18 L62 -12 L71 -7 L57 1 L13 26Z',gold,ink,3);c.restore();
  p('M21 44 L53 39 L36 52Z','#da4b9d');
  c.translate(102+raise*23,60+10*Math.sin(3*t+d)-90*raise);
  facet(0,0,23,.3);p('M-18 -11 L0 -25 L18 -12',null,'#ffc350',5)
 });
 p('M-30 54 Q-2 71 31 48 Q5 102 -30 54Z',ink,ink,3);
 p('M-17 61 L-8 73 L-5 63 M12 60 L16 69 L23 55','#ffedc5');
 if(life>1){
  c.translate(0,-4+b*2);
  p('M-76 -17 L-99 -97 L-54 -65 L-47 -107 L-24 -80 L0 -135 L26 -79 L49 -110 L54 -65 L100 -98 L75 -17 Q0 -36 -76 -17Z',grad(-133,116,'#fff5a0','#ffcc44','#cb6724'),ink,6);
  p('M-81 -72 L-46 -48 L-40 -79 L-23 -54 L0 -108 L23 -54 L40 -79 L46 -48 L81 -72 L65 -34 Q0 -49 -65 -34Z','#a34246');
  for(const d of [-1,1]){
   oval(c,99*d,-97,9,9,gold);ring(c,99*d,-97,9,ink,4)
  }
  p('M-77 -30 Q0 -54 77 -30 L72 -10 Q0 -29 -72 -10Z',grad(-47,36,'#fff99d','#ffb328'),ink,4);
  for(let j=-2;j<=2;j++){
   c.save();c.translate(j*30,-36+3*j*j);c.scale(j===0?1.55:1,j===0?1.55:1);
   p('M0 -16 L12 0 L0 16 L-12 0Z',life>=Math.abs(j)*2+2?'#5cfade':'#763961',ink,3);
   p('M0 -13 L8 0 L0 -2 L-8 0Z','#ffffffa6');c.restore()
  }
 }else{facet(0,-56,21,t*.2);p('M-67 -33 L-23 -15 L0 -25 L24 -14 L68 -35',null,'#ffc875',5)}
 c.restore()
}
// Five independent locations. No travelling tracer between cases.
const kingSites=[[-150,350],[-26,110],[0,73],[0,99],[0,321]];
function kingBody(x,y,site,t){
 const p=royalPath,edge='#9bf5eb';
 c.save();c.translate(x,y);c.lineJoin='round';c.lineCap='round';
 const pos=kingSites[site];
 oval(c,0,654,132,12,'#72ead128');
 for(let j=0;j<27;j++){
  const l=j%5?6:14;
  for(const d of [-1,1])panel(c,d*186,j*25,l,1,0,'#96e3e35c','',0)
 }
 const skin=c.createLinearGradient(-135,0,135,0);
 for(const [k,v] of [[0,'#70d5c7'],[.22,'#2a939f'],[.54,'#126884'],[.8,'#2796a5'],[1,'#76d3c6']])skin.addColorStop(k,v);
 const half='M0 0 C-28 0 -34 21 -32 39 Q-40 33 -33 55 L-28 58 Q-26 72 -17 78 L-18 101 C-22 119 -65 118 -75 138 Q-84 147 -85 181 L-99 235 Q-114 254 -121 292 L-133 315 Q-151 328 -155 347 Q-159 358 -154 359 L-139 338 L-146 368 Q-146 379 -141 375 L-132 353 L-135 378 Q-132 385 -128 376 L-120 352 Q-111 361 -116 335 L-114 320 Q-95 292 -80 256 L-64 218 L-53 186 Q-39 227 -44 251 C-54 279 -66 302 -62 350 L-45 454 C-48 479 -54 500 -43 547 L-30 611 Q-26 622 -40 639 Q-48 651 -37 652 L-13 652 Q-4 647 -10 626 L-10 602 L-9 525 L-13 459 L-4 379 L0 347';
 royalPair(()=>{
  p(half+'Z',skin);p(half,null,edge,2.3);
  p('M-32 133 L-61 143 L-88 238 L-122 315 M-47 332 L-29 454 L-21 612',null,'#bdf7dd45',9);
  for(const [a,b] of [[-62,146],[-88,239],[-29,454],[-45,339]])oval(c,a,b,8,9,'#b6fce858');
  p('M-13 150 C-36 142 -55 194 -45 222 Q-22 217 -10 207Z','#083f5bd4','#83d8d4',1.5);
  p('M0 161 L-22 178 L-35 194 M-22 178 L-21 203',null,'#c3f1dd9c',4);
  for(let j=0;j<5;j++)p('M-4 '+(158+j*13)+' q-24 -8 -46 12',null,'#b2f4f335',2);
  p('M-12 270 Q-51 251 -56 301 Q-41 300 -14 332',null,'#bcf6ec47',10);
  p('M-19 80 Q-21 112 -55 128 M-14 111 L-46 149',null,'#7ae7c3',2);
  for(let j=0;j<5;j++)oval(c,-21-j*4,91+j*7,3,4,'#95ffce');
  p('M-4 44 Q-14 40 -23 44 M-5 67 Q-14 65 -18 69',null,'#7bc3c6',2);
  if(site===4)p('M-9 294 Q-38 275 -42 299',null,'#ffc0b5',3);
  if(site===4)oval(c,-34,299,7,5,'#ff988f')
 });
 p('M-14 73 Q0 81 14 73 L10 65 L-10 65Z','#16526c');
 p('M0 81 L0 161',null,'#b3eadcaa',10);
 for(let j=0;j<10;j++)p('M-6 '+(114+j*5)+' h12',null,'#26698e',1.7);
 p('M-10 95 Q0 89 10 95 L5 106 L-5 106Z','#87ffe0');
 if(site===4)p('M-18 290 Q0 281 18 290 L6 312 L5 324 L-5 324 L-6 312Z','#fd998c','#ffe2be');
 if(site===4)p('M-10 294 L0 305 L10 294 M0 305 V321',null,'#98386a',2.5);
 c.translate(...pos);
 const a=t%1.8/1.8;
 oval(c,0,0,58,58,royalLight(0,0,58,'#ffd56594','#ffac4600'));
 ring(c,0,0,22,'#ffde82',3);ring(c,0,0,9,'#fff7ca',3);oval(c,0,0,7,7,'#ff7048');
 c.globalAlpha=1-a;ring(c,0,0,25+32*a,'#ffdd87',3);c.restore()
}
