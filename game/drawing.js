function pic(c,k,x,y,w,h=w,angle=0,frame=-1){
 const im=imgs[k];c.save();c.translate(x,y);c.rotate(angle);
 if(frame<0)c.drawImage(im,-w/2,-h/2,w,h);
 else{
  // 带屑颗粒的第三帧跨过等分线。使用透明间隔取样，并按身体中心对齐。
  const [start,width]=k==='flakes'?[[0,724],[679,724],[1400,748]][frame]:
   k==='rush'&&frame===1?[724,710]:k==='rush'&&frame===2?[1431,724]:[frame*724,724];
  const out=w*width/724;
  c.drawImage(im,start,0,width,724,-out/2,-h/2,out,h)
 }
 c.restore();
}
function oval(c,x,y,rx,ry,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fill()}
function panel(c,x,y,w,h,r,fill,stroke='#102a39',line=4){
 c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();
 if(line){c.strokeStyle=stroke;c.lineWidth=line;c.stroke()}
}
function txt(c,s,x,y,size,color='#3b1925',outline=0){
 s=tx(s);
 c.font='900 '+size+'px "Microsoft YaHei",sans-serif';c.textBaseline='middle';c.textAlign='center';
 if(outline){c.lineJoin='round';c.strokeStyle='#113047';c.lineWidth=outline;c.strokeText(s,x,y)}
 c.fillStyle=color;c.fillText(s,x,y);
}
function ring(c,x,y,r,color,width=4){
 c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke()
}
function burst(c,x,y,p,color,n=10,reach=81){
 if(p<0||p>=1)return;
 c.save();c.globalAlpha*=1-p*p;
 for(let i=0;i<n;i++){
  const a=TAU*i/n+.6, r=(.18+Math.sin(p*1.6))*reach*(.62+(i%4)*.13);
  const dx=x+Math.cos(a)*r,dy=y+Math.sin(a)*r*.76+p*p*17;
  oval(c,dx,dy,6-4*p,6-4*p,i%3?color:'#fffcdd');
 }
 c.restore();
}
