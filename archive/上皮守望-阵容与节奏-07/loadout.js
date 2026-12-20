'use strict';
const capacity=[4,5,6,7,8];
let applied=[];
const roles=['生产 ATP','直射 / 手动抛射','点杀移动颗粒','横向清感染格','感染格延时','清理单位和碎屑','局部减速','拦截一整群','纵向清感染格','近战 / 清碎屑','跨路转移','加快邻格攻击','点杀感染格'];
const hints=['它从第 5 列出发，沿途留下碎屑。巨噬细胞可以边打边清。','它专打本路最后方。辅助 T 可挡球，也可在投球前抛射。','它到第 4 列就换路。用抛射追过弯，或在岔口铺黏膜 IgA。','它踩中亮线就加速。先铺黏膜 IgA，等它闯进蓝色区域。','它在亮线处出现。驻留 T 守一列，干扰素能让 NK 更快再出战。'];
const order=[0,1,3,9,2,4,6,7,8,10,11,12];
let picks=[],cd=[],carrier=null,hover=-1,pickNote='',animTime=0;
function remember(){
 try{localStorage.setItem('epiwatch.07.'+biome,JSON.stringify(picks))}catch{}
}
function openPicker(){
 let value;
 try{value=JSON.parse(localStorage.getItem('epiwatch.07.'+biome))}catch{}
 const saved=Array.isArray(value)&&value.length===capacity[biome]&&new Set(value).size===value.length&&value.every(i=>order.includes(i));
 picks=saved?value:[...tactics[biome][0][1]];
 reset();phase='pick';pause(false);hover=-1;pickNote='';
 tell('点亮的卡已入队。先点一张移出，再选新卡。吞噬清理不占卡槽。');
 setPractice(false)
}
function setPractice(enabled){
 document.querySelectorAll('[data-id],#showDoc').forEach(el=>el.disabled=!enabled)
}
function confirmDeck(){
 const missing=capacity[biome]-picks.length;
 if(missing)pickNote='还差 '+missing+' 张卡，点击上方卡牌补齐。';
 else if(!picks.some(i=>[3,8,12].includes(i)))pickNote='需要能处理感染格的卡，例如效应 T。';
 else if(!picks.some(i=>[1,2,9].includes(i)))pickNote='需要能攻击移动颗粒的卡，例如浆细胞。';
 else{remember();reset();setPractice(true);return}
 tell(pickNote)
}
function pickIndex(x,y){
 const a=Math.floor((x-39)/268),b=Math.floor((y-203)/224);
 if(a<0||a>5||b<0||b>1||x-39-268*a>253||y-203-224*b>209)return -1;
 return order[b*6+a]
}
function chooseAt(x,y){
 pickNote='';let i=pickIndex(x,y);
 if(y>=727&&y<=864&&x>=43&&x<43+capacity[biome]*128)i=picks[Math.floor((x-43)/128)]??-1;
 if(x>=1110&&x<=1632&&y>=725&&y<=868){
  if(y>798)return confirmDeck();
  return preset(x<1370?0:1)
 }
 if(x>=1460&&x<=1632&&y>=670&&y<=715){picks=[];hover=-1;return tell('已清空，请重新选卡。')}
 if(i<0)return;
 hover=i;describe(i);
 if(picks.includes(i))picks=picks.filter(v=>v!==i);
 else if(picks.length===capacity[biome])pickNote='卡槽已满，点一张已选的卡腾出位置。';
 else picks.push(i);
 tell(pickNote||deck[i][3])
}
function portrait(i,x,y,w,frame=0){
 if(i===5||i===6||i===7)pic(c,['engulf','iga','barrier'][i-5],x,y,w,w,0,frame);
 else raw(c,deck[i][2],x,y,w,frame)
}
function picker(){
 c.drawImage(imgs[grounds[biome]],0,0,1672,941);
 panel(c,0,0,1672,941,0,'#09253882','',0);
 panel(c,17,16,1638,156,30,'#102f41f5','#ffefc0',3);
 txt(c,'第 '+(biome+1)+' 图   /   '+maps[biome],220,62,26,'#92e8d3');
 txt(c,'选择出战阵容',220,118,44,'#fff1ce');
 c.save();c.beginPath();c.roundRect(430,26,194,136,24);c.clip();
 c.drawImage(imgs[grounds[biome]],430,26,242,136);
 pic(c,species[biome],527,95,biome===4?213:174,biome===4?213:174,0,[0,1,2,0][Math.floor(animTime*2)%4]);c.restore();
 panel(c,661,38,171,43,20,'#ffb8a8','',0);txt(c,'本图特有',746,60,24,'#592938');
 c.save();c.textAlign='left';c.font='bold 34px "Microsoft YaHei",sans-serif';c.fillStyle='#fff5d8';c.fillText(terrain[biome][1],856,60);
 c.font='bold 25px "Microsoft YaHei",sans-serif';c.fillStyle='#fcf2e3';c.fillText(hints[biome],662,119,962);c.restore();
 for(const [n,i] of order.entries()){
  const x=39+n%6*268,y=203+224*Math.floor(n/6),pos=picks.indexOf(i),on=pos>=0;
  panel(c,x-2,y+5,257,210,24,'#0a2233b8','',0);
  panel(c,x,y,253,209,23,on?'#fff3ce':'#f5ede3',hover===i?'#ffc036':on?'#49edc9':'#183645',hover===i||on?6:3);
  if(on){oval(c,x+222,y+31,21,21,'#127c71');txt(c,''+(pos+1),x+222,y+32,23,'#fff9db')}
  pic(c,'atp',x+29,y+29,32);txt(c,''+deck[i][1],x+62,y+30,23);
  portrait(i,x+127,y+58,i===4?113:i===2?92:127);
  txt(c,deck[i][0],x+127,y+126,29,'#193749');
  txt(c,roles[i],x+127,y+158,21,'#245a61');
  txt(c,'冷却 '+cooldown[i]+' 秒',x+127,y+188,20,'#905025')
 }
 panel(c,18,658,1636,267,28,'#0c3043f7','#275264',3);
 txt(c,'出战  '+picks.length+' / '+capacity[biome],125,694,27,'#fff3d6');
 txt(c,'点击已选卡牌移出',376,695,22,'#a3dcd6');
 portrait(5,789,693,68);txt(c,'吞噬清理不占卡位',934,694,22,'#a5ffda');
 for(let j=0;j<capacity[biome];j++){
  const x=43+j*128,i=picks[j];
  panel(c,x,730,116,130,16,i==null?'#113648':'#214c59','#5a918f',2);
  if(i==null)txt(c,'+',x+58,795,38,'#82aba7');
  else{portrait(i,x+58,779,104);txt(c,deck[i][0],x+58,836,21,'#fff4d3')}
 }
 const active=tacticId();
 txt(c,'试试两套打法',1214,693,24,'#ffe7b7');
 panel(c,1460,672,172,40,15,'#28556a','#538094',2);txt(c,'清空',1546,693,22,'#eef9ed');
 for(const [x,y,w,label,n] of [[1110,728,251,tactics[biome][0][0],0],[1379,728,251,tactics[biome][1][0],1],[1110,801,520,'确认阵容，进入布阵',2]]){
  panel(c,x,y,w,60,18,y>800?'#85edc7':n===active?'#ffdb94':'#24516a','#6eafa8',2);
  txt(c,label,x+w/2,y+30,26,y>800||n===active?'#0c3844':'#f2ffef')
 }
 const note=pickNote||(hover<0?planTip():deck[hover][3]);
 c.save();c.font='bold 22px "Microsoft YaHei",sans-serif';c.fillStyle=pickNote?'#ffbf82':'#fff4d9';c.textAlign='center';c.fillText(note,836,894,1550);c.restore()
}
function hand(){
 [...picks,5].forEach((i,j)=>{
  const step=stepWidth(),x=214+j*step,w=step-8,mid=x+w/2,rest=cd[i]-time;
  const [name,cost]=deck[i];
  panel(c,x,8,w,116,16,sel===i?'#ffdf80':i===5?'#a0f4cb':cost>atp?'#cbc7c0':'#fff3d7',sel===i?'#f89909':'#082739',4);
  portrait(i,mid-w*.18,49,87);if(rest<=0)txt(c,name,mid,102,21);
  if(rest<=0&&i!==5){pic(c,'atp',mid+w*.26,31,30);txt(c,''+cost,mid+w*.26,65,22)}
  else if(i===5)txt(c,'免费',mid+w*.23,50,20,'#13564a');
  if(rest>0){
   panel(c,x,8,w,116,16,'#112c3abc','',0);
   txt(c,Math.ceil(rest)+'s',mid+w*.18,46,30,'#fff5cc');txt(c,name,mid,92,21,'#fff7e7');
   panel(c,x+9,111,(w-18)*clamp(1-rest/applied[i]),6,3,'#63f9d5','',0)
  }
 })
}

